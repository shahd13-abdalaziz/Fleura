# FlowerShop – Backend Foundation

Clean Architecture ASP.NET Core backend لمنصة طلب الورد أونلاين.

## البنية (Clean Architecture)

```
FlowerShop.sln
src/
  FlowerShop.Domain          <- الكيانات الأساسية (Entities/Enums) - لا يعتمد على أي حاجة تانية
  FlowerShop.Application     <- DTOs + Interfaces + Business Logic (Services)
  FlowerShop.Infrastructure  <- EF Core + SQL Server + JWT + Repository implementation
  FlowerShop.API             <- Controllers + Program.cs (نقطة الدخول)
```

الاعتمادية بتمشي في اتجاه واحد فقط:
`API -> Infrastructure -> Application -> Domain`
(Domain مش عارف حاجة عن حد، وده اللي بيخلي الآركيتكتشر "clean").

## المتطلبات قبل التشغيل

1. .NET 8 SDK
2. SQL Server (LocalDB يكفي في التطوير) أو أي SQL Server instance
3. (اختياري) `dotnet-ef` tool: `dotnet tool install --global dotnet-ef`

## خطوات التشغيل

```bash
# 1. من مجلد المشروع الرئيسي
cd FlowerShop

# 2. استرجاع الـ packages
dotnet restore

# 3. عدّل الـ connection string في:
#    src/FlowerShop.API/appsettings.json -> ConnectionStrings:DefaultConnection

# 4. (اختياري لكن موصى بيه) أنشئ أول Migration بدل الاعتماد على EnsureCreated:
cd src/FlowerShop.API
dotnet ef migrations add InitialCreate --project ../FlowerShop.Infrastructure --startup-project .
dotnet ef database update --project ../FlowerShop.Infrastructure --startup-project .

# 5. شغّل الـ API
dotnet run
```

هيفتح Swagger تلقائيًا على `https://localhost:7080/swagger` وتقدر تجرب كل الـ endpoints من هناك.

## بيانات الدخول الافتراضية للأدمن (بعد أول تشغيل)

- Username: `admin`
- Password: `Admin@123`

⚠️ غيّرها فورًا في بيئة الإنتاج، وده بس عشان تقدر تدخل لوحة التحكم أول مرة.

## أهم الـ Endpoints

| Method | Route | Auth | الوظيفة |
|---|---|---|---|
| POST | `/api/auth/login` | عام | تسجيل دخول الأدمن، بيرجع JWT |
| GET | `/api/products` | عام | عرض البوكيهات المتاحة (للعميل) |
| GET | `/api/products?all=true` | عام | عرض كل البوكيهات (للأدمن) |
| POST | `/api/products` | Admin | إضافة بوكيه جديد |
| PUT | `/api/products/{id}` | Admin | تعديل بوكيه |
| DELETE | `/api/products/{id}` | Admin | حذف بوكيه |
| POST | `/api/orders` | عام | العميل يعمل طلب جديد |
| GET | `/api/orders` | Admin | كل الطلبات (فيها فلتر `?status=`) |
| GET | `/api/orders/{id}` | Admin | تفاصيل طلب |
| PUT | `/api/orders/{id}/status` | Admin | تغيير حالة الطلب |

للـ Admin endpoints، لازم تبعت الهيدر:
```
Authorization: Bearer {token اللي رجع من /api/auth/login}
```

## إعدادات مهمة قبل الرفع (Production)

- غيّر `Jwt:Key` في `appsettings.json` لقيمة عشوائية طويلة وسرية (متسيبهاش في الكود، حطها في User Secrets أو environment variables).
- عدّل `Cors:AllowedOrigins` لتضيف دومين الفرونت إند الحقيقي بتاعك.
- بدّل `EnsureCreated()` بـ EF Core Migrations حقيقية (خطوة 4 فوق) قبل الإنتاج.

## الخطوة الجاية

الفرونت إند (صفحة العميل + لوحة تحكم الأدمن) هتتبني بـ React منفصل ويكلم الـ API ده عن طريق الـ endpoints اللي فوق. لو حبيت أساعدك في:
- عمل React project منظم بنفس روح الـ Clean layering (services / hooks / components)
- كتابة الـ Axios client اللي بيكلم الـ API ده
قولّي وهبنيهملك.
