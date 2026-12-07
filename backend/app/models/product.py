from typing import TYPE_CHECKING
from sqlalchemy import ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base
from app.models.favorite import Favorite

if TYPE_CHECKING:
    from app.models.category import Category
    from app.models.cart_item import CartItem
    from app.models.order_item import OrderItem
    from app.models.product_image import ProductImage

class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    brand: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    description: Mapped[str] = mapped_column(Text, default="", nullable=False)
    style: Mapped[str] = mapped_column(String(50), default="", nullable=False)
    price: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    stock_quantity: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    category_id: Mapped[int | None] = mapped_column(
        ForeignKey("categories.id", ondelete="SET NULL"),
        nullable=True,
    )
    
    sku: Mapped[str | None] = mapped_column(String(50), unique=True, nullable=True)

    category: Mapped["Category | None"] = relationship(back_populates="products")
    cart_items: Mapped[list["CartItem"]] = relationship(back_populates="product")
    order_items: Mapped[list["OrderItem"]] = relationship(back_populates="product")
    images: Mapped[list["ProductImage"]] = relationship(
        back_populates="product", 
        cascade="all, delete-orphan",
        lazy="selectin"
        )
    favorites: Mapped[list["Favorite"]] = relationship(
        back_populates="product", 
        cascade="all, delete-orphan",
        lazy="selectin" 
    )