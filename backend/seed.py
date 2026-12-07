import asyncio
import os
from decimal import Decimal
from app.db.session import AsyncSessionLocal
from app.models.product import Product
from app.models.product_image import ProductImage

PRODUCTS_DATA = [
    {"sku": "FR-ADT-01", "name": "Джинсы багги", "brand": "XANTRAK", "style": "Y2K", "price": 6500, "cat": 4, "file_prefix": "baggy"},
    {"sku": "FR-KID-01", "name": "Сумка багет", "brand": "Lacoste", "style": "Y2K", "price": 1500, "cat": 5, "file_prefix": "bag"},
    {"sku": "FR-ADT-02", "name": "Кроп-топ", "brand": "FEELZ", "style": "Y2K", "price": 2700, "cat": 4, "file_prefix": "crop-top"},
    {"sku": "FR-ACC-01", "name": "Очки", "brand": "Polaroid", "style": "Sport", "price": 9500, "cat": 3, "file_prefix": "glasses"},
    {"sku": "FR-ACC-02", "name": "Перчатки", "brand": "Reebok", "style": "Sport", "price": 1800, "cat": 3, "file_prefix": "gloves"},
    {"sku": "FR-KID-02", "name": "Шапка бини", "brand": "ZHRILL", "style": "Sport", "price": 1400, "cat": 5, "file_prefix": "hat"},
    {"sku": "FR-KID-03", "name": "Худи", "brand": "CVVSO", "style": "Y2K", "price": 3500, "cat": 5, "file_prefix": "huddi"},
    {"sku": "FR-ADT-04", "name": "Худи", "brand": "Lacoste", "style": "Sport", "price": 10500, "cat": 4, "file_prefix": "hudi"},
    {"sku": "FR-ADT-05", "name": "Джинсы", "brand": "Diesel", "style": "Y2K", "price": 23000, "cat": 4, "file_prefix": "jeans"},
    {"sku": "FR-KID-04", "name": "Лонгслив Hallo Kitty", "brand": "FEELZ", "style": "Y2K", "price": 2800, "cat": 5, "file_prefix": "long"},
    {"sku": "FR-ADT-07", "name": "Шорты", "brand": "ZHRILL", "style": "Y2K", "price": 3900, "cat": 4, "file_prefix": "shorts"},
    {"sku": "FR-KID-05", "name": "Кеды", "brand": "Converse", "style": "Y2K", "price": 8000, "cat": 5, "file_prefix": "sneakers"},
    {"sku": "FR-KID-06", "name": "Футболка", "brand": "Brooklin", "style": "Sport", "price": 2100, "cat": 5, "file_prefix": "t-shirt"},
    {"sku": "FR-ADT-03", "name": "Полувер", "brand": "ZHRILL", "style": "Casual", "price": 4900, "cat": 4, "file_prefix": "half-ver"},
    {"sku": "FR-ADT-06", "name": "Джоггеры", "brand": "ZHRILL", "style": "Casual", "price": 8500, "cat": 4, "file_prefix": "joggers"},
]

async def seed():
    async with AsyncSessionLocal() as db:
        for item in PRODUCTS_DATA:
            product = Product(
                name=item["name"],
                brand=item["brand"],
                description="Стильная вещь из новой коллекции Freedom.",
                style=item["style"],
                price=Decimal(str(item["price"])),
                sku=item["sku"],
                category_id=item["cat"],
                stock_quantity=100
            )
            db.add(product)
            await db.flush() 

            prefix = item["file_prefix"]
            for i in range(1, 4): 
                filename = f"{prefix}-{i}.jpg"
                filepath = os.path.join("uploads", filename)
                
                if os.path.exists(filepath):
                    image = ProductImage(
                        product_id=product.id,
                        url=f"/uploads/{filename}",
                        is_main=(i == 1)
                    )
                    db.add(image)

        await db.commit()
        print("✅ Успешно добавлено 15 товаров с фотографиями!")

if __name__ == "__main__":
    asyncio.run(seed())