from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.favorite import Favorite
from app.models.product import Product

async def get_user_favorites(db: AsyncSession, user_id: int) -> list[Product]:
    stmt = (
        select(Product)
        .join(Favorite, Favorite.product_id == Product.id)
        .where(Favorite.user_id == user_id)
        .options(selectinload(Product.images))
    )
    result = await db.execute(stmt)
    return list(result.scalars().all())

async def toggle_favorite(db: AsyncSession, user_id: int, product_id: int) -> bool:
    stmt = select(Favorite).where(
        Favorite.user_id == user_id,
        Favorite.product_id == product_id
    )
    result = await db.execute(stmt)
    existing = result.scalars().first()

    if existing:
        await db.delete(existing)
        await db.commit()
        return False 
    else:
        new_fav = Favorite(user_id=user_id, product_id=product_id)
        db.add(new_fav)
        await db.commit()
        return True