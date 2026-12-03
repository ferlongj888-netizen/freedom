from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.security import get_current_user, get_current_admin
from app.crud import order as order_crud
from app.db.session import get_db
from app.models.user import User
from app.models.order import Order
from app.models.order_item import OrderItem
from app.schemas.order import OrderRead, OrderStatusUpdate

router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("", response_model=OrderRead, status_code=status.HTTP_201_CREATED)
async def checkout(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        order = await order_crud.create_order_from_cart(db, current_user.id)
        return order
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("", response_model=list[OrderRead])
async def get_my_orders(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await order_crud.get_user_orders(db, current_user.id)

@router.get("/admin/all", response_model=list[OrderRead])
async def get_all_orders_admin(
    db: AsyncSession = Depends(get_db),
    current_admin: User = Depends(get_current_admin), # <-- вот тут проверка роли
):
    return await order_crud.get_all_orders(db)

@router.put("/{order_id}/status", response_model=OrderRead)
async def change_order_status(
    order_id: int,
    data: OrderStatusUpdate,
    db: AsyncSession = Depends(get_db),
    current_admin: User = Depends(get_current_admin),
):
    order = await db.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Заказ не найден")
    
    order.status = data.status
    await db.commit()
    
    # Возвращаем заказ со всеми товарами (чтобы фронтенд не ругался)
    stmt = (
        select(Order)
        .where(Order.id == order.id)
        .options(selectinload(Order.items).selectinload(OrderItem.product))
    )
    result = await db.execute(stmt)
    return result.scalars().first()
