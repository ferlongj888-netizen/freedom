from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.security import get_current_user
from app.crud import favorite as favorite_crud
from app.db.session import get_db
from app.models.user import User
from app.schemas.product import ProductRead

router = APIRouter(prefix="/favorites", tags=["favorites"])

@router.get("", response_model=list[ProductRead])
async def get_my_favorites(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return await favorite_crud.get_user_favorites(db, current_user.id)

@router.post("/{product_id}/toggle")
async def toggle_product_favorite(
    product_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    is_favorite = await favorite_crud.toggle_favorite(db, current_user.id, product_id)
    return {"is_favorite": is_favorite}