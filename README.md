# Car Parts Store - سیستم مدیریت لوازم یدکی ماشین

یک پروژه کامل برای مدیریت فروشگاه لوازم یدکی ماشین با پنل ادمین پیشرفته.

## 🚀 ویژگی‌های پروژه

### Backend (.NET 8)
- **ASP.NET Core Web API** با Clean Architecture
- **Entity Framework Core** با SQL Server
- **JWT Authentication** با Role-Based Authorization
- **Swagger/OpenAPI** برای مستندسازی API
- **AutoMapper** برای مپینگ DTOها
- **FluentValidation** برای اعتبارسنجی

### Frontend (React + TypeScript)
- **React 18** با TypeScript
- **Material-UI** برای کامپوننت‌های UI
- **Redux Toolkit** برای مدیریت State
- **React Router** برای Routing
- **React Query** برای مدیریت API Calls
- **React Hook Form** با Yup Validation

### پنل ادمین
- داشبورد با آمار و نمودارها
- مدیریت کامل محصولات (CRUD)
- مدیریت کاربران و نقش‌ها
- مدیریت سفارشات
- آپلود تصاویر محصولات
- گزارش‌گیری و آمار فروش

## 📁 ساختار پروژه

```
CarPartsStore/
├── Backend/                    # پروژه .NET
│   ├── CarPartsStore.API/      # لایه API
│   ├── CarPartsStore.Core/     # لایه Core (Entities, DTOs, Interfaces)
│   ├── CarPartsStore.Application/ # لایه Application (Services, Validators)
│   └── CarPartsStore.Infrastructure/ # لایه Infrastructure (Data, Repositories)
├── Frontend/                   # پروژه React
│   ├── admin-panel/           # پنل مدیریت
│   └── customer-website/      # وبسایت مشتریان (آینده)
└── Database/                  # فایل‌های دیتابیس
```

## 🛠️ راه‌اندازی پروژه

### روش ۱: با Docker (توصیه شده)

```bash
# کلون کردن پروژه
git clone <repository-url>
cd CarPartsStore

# راه‌اندازی با Docker Compose
docker-compose up -d
```

سرویس‌ها:
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:3000
- **SQL Server**: localhost:1433

### روش ۲: راه‌اندازی دستی

#### Backend (.NET 8)
```bash
cd Backend

# نصب dependencies
dotnet restore

# اجرای پروژه
dotnet run --project CarPartsStore.API
```

#### Frontend (React)
```bash
cd Frontend/admin-panel

# نصب dependencies
npm install

# اجرای پروژه
npm run dev
```

## 🔧 پیکربندی

### Backend Configuration
فایل `appsettings.json` را در پروژه API ویرایش کنید:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=CarPartsStore;Trusted_Connection=True;TrustServerCertificate=true;"
  },
  "Token": {
    "Key": "super-secret-key-32-chars-long-1234567890"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

### Frontend Configuration
فایل `.env` را در پنل ادمین ایجاد کنید:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📊 دیتابیس

### Migration و Seed Data
```bash
cd Backend/CarPartsStore.API

# ایجاد migration
dotnet ef migrations add InitialCreate

# اعمال migration به دیتابیس
dotnet ef database update
```

### ساختار Tables
- **Products**: اطلاعات محصولات
- **ProductImages**: تصاویر محصولات
- **Users**: اطلاعات کاربران
- **Orders**: سفارشات
- **OrderItems**: آیتم‌های سفارش

## 👤 احراز هویت

### نقش‌ها (Roles)
- **Admin**: دسترسی کامل به همه بخش‌ها
- **Moderator**: دسترسی به مدیریت محصولات و سفارشات
- **User**: دسترسی محدود به مشاهده

### API Endpoints
- `POST /api/auth/login` - ورود کاربر
- `POST /api/auth/register` - ثبت‌نام کاربر
- `GET /api/auth/me` - اطلاعات کاربر جاری

## 🚀 Deploy

### با Docker
```bash
# Build images
docker-compose build

# Run in production mode
docker-compose -f docker-compose.prod.yml up -d
```

### روی Azure/AWS
- **Backend**: Azure App Service یا AWS Elastic Beanstalk
- **Frontend**: Azure Static Web Apps یا AWS S3 + CloudFront
- **Database**: Azure SQL Database یا AWS RDS

## 📝 تست

```bash
# Backend Tests
cd Backend
dotnet test

# Frontend Tests
cd Frontend/admin-panel
npm test
```

## 🤝 مشارکت

1. Fork پروژه
2. ایجاد Branch جدید (`git checkout -b feature/AmazingFeature`)
3. Commit تغییرات (`git commit -m 'Add some AmazingFeature'`)
4. Push به Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 لایسنس
این پروژه تحت لایسنس MIT منتشر شده است.

## 📞 پشتیبانی
برای گزارش باگ یا درخواست ویژگی جدید، Issue جدید ایجاد کنید.