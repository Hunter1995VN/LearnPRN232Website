import { useState } from "react";

const chapters = [
  {
    id: 0,
    title: "Giới thiệu khóa học",
    icon: "🎓",
    color: "#6366f1",
    sections: [
      {
        heading: "Khóa học này học gì?",
        content: `Khóa học PRN232 – "Building Cross-Platform Back-End Application with .NET" giúp bạn xây dựng các ứng dụng back-end (phần phía server) chạy được trên nhiều nền tảng khác nhau (Windows, Linux, macOS).

Cụ thể bạn sẽ học:
• Xây dựng RESTful Web API bằng ASP.NET Core
• Sử dụng OData để truy vấn dữ liệu linh hoạt
• Bảo mật API với JWT (JSON Web Token)
• Gửi request từ JavaScript (AJAX/jQuery) đến Web API
• Xây dựng service bằng WCF (Windows Communication Foundation)
• Tìm hiểu gRPC – framework API thế hệ mới
• Hiểu về kiến trúc Microservices`
      },
      {
        heading: "Yêu cầu đầu vào",
        content: `Bạn cần đã hoàn thành môn PRN222 (Building Cross-Platform Web Application With .NET) – tức là đã biết cơ bản về C# và .NET.`
      },
      {
        heading: "Môi trường học tập",
        content: `• .NET 8 trở lên
• Visual Studio 2022 trở lên
• MS SQL Server 2016 trở lên
• Postman (để test API)`
      },
      {
        heading: "Thang điểm",
        content: `• Progress Tests (PT): 10%
• Assignments (AS): 10%
• Practical Exam (PE): 25%
• Group Project (GP): 25%
• Final Exam (FE): 30%

Điều kiện đậu: Tất cả thành phần > 0, PE ≥ 4, FE ≥ 4, và điểm tổng ≥ 5.`
      }
    ]
  },
  {
    id: 1,
    title: "ASP.NET Core & RESTful Service",
    icon: "🌐",
    color: "#0ea5e9",
    sections: [
      {
        heading: "HTTP là gì?",
        content: `HTTP (HyperText Transfer Protocol) là giao thức truyền thông giữa trình duyệt (client) và máy chủ (server).

Ví dụ đơn giản: Khi bạn gõ "google.com" vào trình duyệt:
1. Trình duyệt gửi một HTTP Request đến server của Google
2. Server xử lý và trả về HTTP Response chứa trang web

Một HTTP Request gồm:
• URL: địa chỉ của tài nguyên (vd: /api/products)
• Verb (Method): loại hành động (GET, POST, PUT, DELETE...)
• Headers: thông tin phụ (định dạng dữ liệu, xác thực...)
• Body: dữ liệu gửi kèm (thường dùng trong POST, PUT)

Một HTTP Response gồm:
• Status Code: kết quả (200 = OK, 404 = Không tìm thấy, 500 = Lỗi server...)
• Headers: thông tin về response
• Body: dữ liệu trả về`
      },
      {
        heading: "HTTP Status Codes – Mã trạng thái",
        content: `Mã trạng thái cho biết kết quả của request:

✅ 2xx – Thành công:
  200 OK – Request thành công
  201 Created – Tạo mới thành công
  204 No Content – Thành công nhưng không có dữ liệu trả về

⚠️ 4xx – Lỗi từ phía Client:
  400 Bad Request – Dữ liệu gửi lên sai
  401 Unauthorized – Chưa đăng nhập
  403 Forbidden – Không có quyền truy cập
  404 Not Found – Không tìm thấy tài nguyên

🔴 5xx – Lỗi từ phía Server:
  500 Internal Server Error – Lỗi trong code server`
      },
      {
        heading: "Entity Framework Core (EF Core)",
        content: `EF Core là ORM (Object Relational Mapping) – công cụ giúp bạn làm việc với database mà không cần viết SQL thủ công.

ORM là gì? → Ánh xạ các class C# thành bảng trong database

Ưu điểm của EF Core:
• Viết code C# thay vì SQL
• Hỗ trợ cả SQL Server, MySQL, SQLite, PostgreSQL...
• Tích hợp tốt với LINQ (Language Integrated Query)
• Hỗ trợ cả Windows, Linux, macOS

DbContext – trái tim của EF Core:
public class AppDbContext : DbContext
{
    public DbSet<Product> Products { get; set; }
    public DbSet<Category> Categories { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder options)
        => options.UseSqlServer("connection_string_here");
}`
      },
      {
        heading: "Hai workflow của EF Core",
        content: `Database First (DB trước, code sau):
• Bạn đã có database sẵn
• Dùng lệnh để generate ra Model classes
• Lệnh: Scaffold-DbContext "ConnectionString" Microsoft.EntityFrameworkCore.SqlServer -o Models

Code First (Code trước, DB sau):
• Bạn viết Model classes trước
• EF Core tạo database từ code của bạn
• Dùng Migrations để cập nhật database

Các bước Code First:
1. Tạo Model classes
2. Tạo DbContext
3. Cấu hình connection string
4. Chạy lệnh Add-Migration
5. Chạy lệnh Update-Database

Lệnh Migration:
Add-Migration InitialMigration -o Db/Migrations
Update-Database -verbose`
      },
      {
        heading: "DTO – Data Transfer Object",
        content: `DTO là class đặc biệt dùng để truyền dữ liệu giữa API và client.

Tại sao cần DTO?
• Không expose tất cả dữ liệu của Entity ra ngoài (bảo mật)
• Entity có thể thay đổi mà không ảnh hưởng đến API
• Có thể thêm validation logic vào DTO

Ví dụ:
// Entity (dùng với database)
public class User
{
    public int Id { get; set; }
    public string Username { get; set; }
    public string PasswordHash { get; set; }  // Không được expose!
    public string Email { get; set; }
}

// DTO (dùng với API)
public class UserDto
{
    public int Id { get; set; }
    public string Username { get; set; }
    public string Email { get; set; }
    // Không có PasswordHash!
}

AutoMapper – thư viện tự động map từ Entity sang DTO:
// Thay vì viết thủ công:
var dto = new UserDto { Id = user.Id, Username = user.Username, ... };

// Dùng AutoMapper:
var dto = _mapper.Map<UserDto>(user);`
      }
    ]
  },
  {
    id: 3,
    title: "Media Formatters & Content Negotiation",
    icon: "🔄",
    color: "#f59e0b",
    sections: [
      {
        heading: "Media Type (MIME Type) là gì?",
        content: `Media Type xác định định dạng dữ liệu được truyền qua HTTP.

Cú pháp: type/subtype
Ví dụ:
• text/html      → trang web HTML
• image/png      → ảnh PNG
• application/json → dữ liệu JSON
• application/xml  → dữ liệu XML

Trong HTTP:
• Content-Type header: server báo cho client biết dữ liệu trả về có định dạng gì
• Accept header: client yêu cầu server trả về định dạng nào

Ví dụ:
Client gửi:  Accept: application/json
Server trả:  Content-Type: application/json
             { "id": 1, "name": "Product A" }`
      },
      {
        heading: "JSON vs XML",
        content: `JSON (JavaScript Object Notation):
• Nhẹ, dễ đọc
• Phổ biến nhất trong Web API hiện đại
• Hầu hết ngôn ngữ lập trình đều hỗ trợ
• Content-Type: application/json

Ví dụ JSON:
{
  "id": 1,
  "name": "Laptop",
  "price": 999.99
}

XML (eXtensible Markup Language):
• Nặng hơn, rườm rà hơn JSON
• Dùng nhiều trong hệ thống doanh nghiệp cũ (SOAP)
• Tự mô tả cấu trúc dữ liệu
• Content-Type: application/xml

Ví dụ XML:
<Product>
  <Id>1</Id>
  <Name>Laptop</Name>
  <Price>999.99</Price>
</Product>

→ Kết luận: JSON ngắn gọn hơn, nhẹ hơn, phổ biến hơn trong API hiện đại.`
      },
      {
        heading: "Content Negotiation là gì?",
        content: `Content Negotiation là quá trình server và client thỏa thuận về định dạng dữ liệu sẽ trao đổi.

Cách hoạt động:
1. Client gửi request với Accept header
2. Server xem Accept header và chọn formatter phù hợp
3. Server trả về dữ liệu với định dạng được chọn

Ví dụ:
// Client muốn JSON:
GET /api/products HTTP/1.1
Accept: application/json

// Server trả về:
HTTP/1.1 200 OK
Content-Type: application/json
[{"id":1,"name":"Laptop"}]

// Client muốn XML:
GET /api/products HTTP/1.1
Accept: application/xml

// Server trả về:
HTTP/1.1 200 OK
Content-Type: application/xml
<ArrayOfProduct>...</ArrayOfProduct>

Chú ý:
• Mặc định ASP.NET Core trả JSON
• Nếu không tìm thấy formatter phù hợp → 406 Not Acceptable
• Browsers thường gửi Accept: */* (chấp nhận mọi định dạng)`
      },
      {
        heading: "Media Formatter",
        content: `Media Formatter là component xử lý việc serialize (chuyển object sang text) và deserialize (chuyển text sang object).

ASP.NET Core có sẵn:
• JsonMediaTypeFormatter: xử lý JSON (mặc định)
• XmlMediaTypeFormatter: xử lý XML

Cấu hình JSON serialization:
// Trong Program.cs:
builder.Services.AddControllers()
    .AddJsonOptions(options => {
        // Dùng camelCase (productName thay vì ProductName)
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });

// Hoặc giữ PascalCase:
builder.Services.AddControllers()
    .AddJsonOptions(options => {
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    });

Thêm XML formatter:
builder.Services.AddControllers()
    .AddXmlSerializerFormatters();`
      }
    ]
  },
  {
    id: 4,
    title: "OData trong ASP.NET Core",
    icon: "🔍",
    color: "#8b5cf6",
    sections: [
      {
        heading: "OData là gì?",
        content: `OData (Open Data Protocol) là chuẩn mở (ISO/IEC) để xây dựng và tiêu thụ RESTful API.

OData = REST + Chuẩn hóa

OData thêm vào REST:
• Cú pháp query chuẩn (filter, sort, page...)
• Metadata mô tả cấu trúc dữ liệu
• Các thao tác dữ liệu chuẩn

Tại sao dùng OData?
• Client có thể query dữ liệu linh hoạt mà không cần server tạo nhiều endpoint
• Giảm lượng code cần viết
• Chuẩn hóa cách truy vấn API`
      },
      {
        heading: "Các query option của OData",
        content: `OData cung cấp các query parameters chuẩn để truy vấn dữ liệu:

$select – Chọn các field cần lấy:
GET /api/products?$select=name,price
→ Chỉ trả về field name và price

$filter – Lọc dữ liệu:
GET /api/products?$filter=price gt 100
→ Lọc sản phẩm có giá > 100

Toán tử filter: eq (=), ne (!=), gt (>), ge (>=), lt (<), le (<=)
                and, or, not

$orderby – Sắp xếp:
GET /api/products?$orderby=price desc
→ Sắp xếp theo giá giảm dần

$top – Lấy N bản ghi đầu:
GET /api/products?$top=10
→ Lấy 10 sản phẩm đầu tiên

$skip – Bỏ qua N bản ghi:
GET /api/products?$skip=20&$top=10
→ Bỏ 20 bản ghi, lấy 10 tiếp theo (trang 3)

$expand – Lấy cả dữ liệu liên quan:
GET /api/orders?$expand=customer
→ Lấy đơn hàng kèm thông tin khách hàng

$count – Đếm tổng số bản ghi:
GET /api/products?$count=true

Kết hợp nhiều option:
GET /api/products?$filter=price gt 100&$orderby=name&$top=5&$select=name,price`
      },
      {
        heading: "Cài đặt OData trong ASP.NET Core",
        content: `Bước 1: Cài NuGet package:
dotnet add package Microsoft.AspNetCore.OData --version 9.2.1
dotnet add package Microsoft.EntityFrameworkCore --version 8.0.15
dotnet add package Microsoft.EntityFrameworkCore.SqlServer --version 8.0.15

Bước 2: Định nghĩa Entity Data Model (EDM):
static IEdmModel GetEdmModel()
{
    ODataConventionModelBuilder builder = new();
    builder.EntitySet<Product>("Products");
    return builder.GetEdmModel();
}

Bước 3: Đăng ký OData service trong Program.cs:
builder.Services.AddControllers()
    .AddOData(opt => opt
        .AddRouteComponents("odata", GetEdmModel())
        .Select()
        .Filter()
        .OrderBy()
        .Count()
        .Expand()
        .SetMaxTop(100));

Bước 4: Tạo Controller:
[ApiController]
public class ProductsController : ODataController
{
    [HttpGet, EnableQuery]
    public IQueryable<Product> Get()
    {
        return _context.Products;
    }
}`
      }
    ]
  },
  {
    id: 5,
    title: "Binding, Validation & Routing",
    icon: "🗺️",
    color: "#ef4444",
    sections: [
      {
        heading: "Routing là gì?",
        content: `Routing là cơ chế ánh xạ URL của request đến đúng Controller và Action Method.

Cách bật Routing trong ASP.NET Core:
// Trong Program.cs:
app.UseRouting();   // Bật routing
app.UseEndpoints(endpoints => {
    endpoints.MapControllers(); // Map URL đến Controllers
});

Attribute Routing – cách phổ biến nhất:
[ApiController]
[Route("api/[controller]")]   // api/products
public class ProductsController : ControllerBase
{
    [HttpGet]                  // GET api/products
    public IActionResult GetAll() { ... }

    [HttpGet("{id}")]          // GET api/products/5
    public IActionResult GetById(int id) { ... }

    [HttpPost]                 // POST api/products
    public IActionResult Create(Product p) { ... }
}

Route với nhiều URL:
[HttpGet]
[Route("api/products")]
[Route("api/items")]           // Có thể truy cập qua 2 URL khác nhau
public IActionResult GetAll() { ... }

Route Variables:
[HttpGet("{category}/{id}")]   // /api/products/electronics/5
public IActionResult Get(string category, int id) { ... }`
      },
      {
        heading: "Model Binding",
        content: `Model Binding là quá trình ASP.NET Core tự động trích xuất dữ liệu từ HTTP Request và đưa vào tham số của Action Method.

Framework tìm kiếm dữ liệu theo thứ tự:
1. Form data values (dữ liệu form)
2. Route variables (biến trong URL)
3. Query strings (?key=value)

Primitive Type Binding (kiểu đơn giản):
// Dùng với GET, DELETE – dữ liệu ít
[HttpGet("{id}")]
public IActionResult Get(int id)  // id lấy từ URL
{
    ...
}

// Hoặc từ query string:
GET /api/products?id=5&name=laptop

Complex Type Binding (kiểu phức tạp):
// Dùng với POST, PUT – dữ liệu nhiều, từ body
[HttpPost]
public IActionResult Create([FromBody] Product product)
{
    // product được lấy từ JSON trong body
}

Giá trị mặc định khi không tìm thấy:
• int → 0
• string → ""
• DateTime → 01/01/0001 00:00:00
• float → 0`
      },
      {
        heading: "Model Validation",
        content: `Model Validation kiểm tra tính hợp lệ của dữ liệu trước khi xử lý.

Dùng Data Annotations để khai báo validation rules:
public class Product
{
    [Required]                      // Bắt buộc
    [StringLength(100)]             // Tối đa 100 ký tự
    public string Name { get; set; }

    [Required]
    [Range(0, 99999)]               // Giá trị từ 0 đến 99999
    public decimal Price { get; set; }

    [EmailAddress]                  // Phải đúng định dạng email
    public string ContactEmail { get; set; }

    [Phone]                         // Phải đúng định dạng số điện thoại
    public string Phone { get; set; }

    [RegularExpression("^[A-Z].*")] // Phải bắt đầu bằng chữ hoa
    public string Code { get; set; }
}

Kiểm tra validation trong Controller:
[HttpPost]
public IActionResult Create(Product product)
{
    if (!ModelState.IsValid)  // Nếu validation thất bại
    {
        return BadRequest(ModelState);  // Trả về 400 với lỗi
    }
    // Xử lý tiếp...
}

Lưu ý: Khi dùng [ApiController], ASP.NET Core tự động trả 400 nếu validation lỗi (không cần check ModelState thủ công).`
      },
      {
        heading: "Repository Pattern",
        content: `Repository Pattern là pattern thiết kế tạo lớp trừu tượng giữa data access và business logic.

Tại sao dùng Repository Pattern?
• Code sạch, dễ bảo trì
• Dễ test (có thể mock repository)
• Loose coupling (giảm phụ thuộc)

Cách implement:
// 1. Định nghĩa interface
public interface IProductRepository
{
    IEnumerable<Product> GetAll();
    Product GetById(int id);
    void Add(Product product);
    void Update(Product product);
    void Delete(int id);
}

// 2. Implement interface
public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _context;
    public ProductRepository(AppDbContext context)
        => _context = context;

    public IEnumerable<Product> GetAll()
        => _context.Products.ToList();

    // ... các method khác
}

// 3. Đăng ký trong Program.cs
builder.Services.AddScoped<IProductRepository, ProductRepository>();

// 4. Dùng trong Controller
public class ProductsController : ControllerBase
{
    private readonly IProductRepository _repo;
    public ProductsController(IProductRepository repo)
        => _repo = repo;
}`
      }
    ]
  },
  {
    id: 6,
    title: "Bảo mật RESTful WebService",
    icon: "🔐",
    color: "#dc2626",
    sections: [
      {
        heading: "Authentication vs Authorization",
        content: `Đây là 2 khái niệm quan trọng và hay bị nhầm lẫn:

Authentication (Xác thực) – "Bạn là ai?"
• Kiểm tra danh tính của người dùng
• Ví dụ: đăng nhập bằng username/password
• Kết quả: biết bạn là ai

Authorization (Phân quyền) – "Bạn được làm gì?"
• Kiểm tra quyền hạn sau khi đã xác thực
• Ví dụ: admin có thể xóa user, user thường thì không
• Kết quả: biết bạn được phép làm gì

Ví dụ thực tế:
• Bạn vào tòa nhà (authentication) → quẹt thẻ nhân viên
• Bạn vào phòng server (authorization) → chỉ IT mới vào được`
      },
      {
        heading: "JWT – JSON Web Token",
        content: `JWT là chuẩn mở (RFC 7519) để truyền thông tin an toàn giữa các bên dưới dạng JSON.

Cấu trúc JWT gồm 3 phần (ngăn cách bởi dấu .):
Header.Payload.Signature

Header: thông tin về loại token và thuật toán mã hóa
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload: chứa các claims (thông tin người dùng)
{
  "sub": "1234567890",
  "name": "John Doe",
  "role": "admin",
  "iat": 1516239022
}

Signature: chữ ký số để xác minh token không bị giả mạo
HMACSHA256(base64(header) + "." + base64(payload), secret)

Ví dụ JWT thực tế:
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0In0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

Cách JWT hoạt động:
1. User đăng nhập gửi username + password
2. Server xác thực → tạo JWT token
3. Server trả token cho client
4. Client lưu token (localStorage/cookie)
5. Mỗi request client gửi token trong header: Authorization: Bearer <token>
6. Server xác minh token → cho phép hoặc từ chối`
      },
      {
        heading: "Implement JWT trong ASP.NET Core",
        content: `Bước 1: Cài package:
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer

Bước 2: Cấu hình trong appsettings.json:
{
  "JwtSettings": {
    "Secret": "your-secret-key-minimum-32-characters",
    "Issuer": "your-app",
    "Audience": "your-api",
    "ExpiresInMinutes": 60
  }
}

Bước 3: Đăng ký JWT authentication trong Program.cs:
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options => {
        options.TokenValidationParameters = new TokenValidationParameters {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "your-app",
            ValidAudience = "your-api",
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes("your-secret-key"))
        };
    });

app.UseAuthentication();  // Thêm trước UseAuthorization
app.UseAuthorization();

Bước 4: Bảo vệ Controller/Action:
[Authorize]                     // Yêu cầu đăng nhập
public class ProductsController : ControllerBase { }

[Authorize(Roles = "Admin")]    // Chỉ Admin mới truy cập được
public IActionResult Delete(int id) { }

[AllowAnonymous]                // Ai cũng truy cập được
public IActionResult GetAll() { }`
      },
      {
        heading: "ASP.NET Core Identity",
        content: `ASP.NET Core Identity là hệ thống membership đầy đủ cho ứng dụng .NET.

Chức năng:
• Quản lý users (tạo, sửa, xóa)
• Quản lý roles và claims
• Xác thực password (có hashing)
• Khóa tài khoản sau N lần đăng nhập sai
• Xác nhận email
• Two-factor authentication
• Tích hợp OAuth (Google, Facebook, Microsoft...)

Kiến trúc gồm 2 phần:
Managers: xử lý nghiệp vụ
• UserManager: tạo/sửa/xóa user
• SignInManager: đăng nhập/đăng xuất
• RoleManager: quản lý roles

Stores: lưu trữ dữ liệu
• Mặc định dùng EF Core + SQL Server
• Có thể thay bằng database khác

Cách sử dụng:
// Đăng ký:
builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>();

// Trong Controller:
var result = await _userManager.CreateAsync(user, password);
var result = await _signInManager.PasswordSignInAsync(username, password, ...);`
      }
    ]
  },
  {
    id: 7,
    title: "JavaScript & AJAX với Web API",
    icon: "⚡",
    color: "#f59e0b",
    sections: [
      {
        heading: "JavaScript và XMLHttpRequest",
        content: `JavaScript là ngôn ngữ lập trình của Web – chạy trong trình duyệt.

XMLHttpRequest (XHR) – cách cũ để gọi API:
• Cho phép gửi HTTP request mà không reload trang
• Nền tảng của AJAX

Cách dùng XMLHttpRequest:
var xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.example.com/products", true);
xhr.onload = function() {
    if (xhr.status === 200) {
        var data = JSON.parse(xhr.responseText);
        console.log(data);
    }
};
xhr.send();

Ưu điểm: không cần library
Nhược điểm: code dài, khó đọc → người ta dùng jQuery hoặc Fetch API thay thế`
      },
      {
        heading: "jQuery và AJAX",
        content: `jQuery là thư viện JavaScript giúp code ngắn gọn hơn.

Cú pháp jQuery: $(selector).action()
• $("p")  → chọn tất cả thẻ <p>
• $("#id") → chọn phần tử có id
• $(".class") → chọn phần tử có class

jQuery AJAX – đơn giản hóa việc gọi API:

// Cách 1: $.ajax() – linh hoạt nhất
$.ajax({
    url: "/api/products",
    type: "GET",
    success: function(data) {
        console.log(data);
    },
    error: function(xhr) {
        console.log("Error:", xhr.status);
    }
});

// Cách 2: $.get() – ngắn gọn
$.get("/api/products", function(data) {
    console.log(data);
});

// Cách 3: $.post() – tạo mới
$.post("/api/products", { name: "Laptop", price: 999 }, function(data) {
    console.log("Created:", data);
});

Gửi PUT request (cập nhật):
$.ajax({
    url: "/api/products/5",
    type: "PUT",
    contentType: "application/json",
    data: JSON.stringify({ id: 5, name: "New Name", price: 1200 }),
    success: function(data) { ... }
});

Gửi DELETE request (xóa):
$.ajax({
    url: "/api/products/5",
    type: "DELETE",
    success: function() { alert("Deleted!"); }
});`
      },
      {
        heading: "AJAX là gì?",
        content: `AJAX = Asynchronous JavaScript And XML

AJAX cho phép web page:
• Cập nhật nội dung mà không cần reload cả trang
• Gửi và nhận dữ liệu từ server ở background
• Cải thiện trải nghiệm người dùng

Ví dụ thực tế của AJAX:
• Gmail: email mới xuất hiện tự động
• Google Maps: bản đồ cập nhật khi kéo
• Facebook: Like mà không reload trang
• Auto-complete trong ô search

Luồng hoạt động:
1. User tương tác (click button, gõ text...)
2. JavaScript tạo XMLHttpRequest
3. Request gửi đến server (Web API)
4. Server xử lý và trả response
5. JavaScript nhận response và cập nhật UI

jQuery AJAX Methods:
• $.ajax()   → Đa năng, đầy đủ option
• $.get()    → GET request
• $.post()   → POST request
• $.getJSON() → GET và parse JSON tự động`
      },
      {
        heading: "CORS – Cross-Origin Resource Sharing",
        content: `CORS là cơ chế bảo mật của browser, ngăn JavaScript gọi API từ domain khác.

Vấn đề:
• Frontend: http://localhost:3000
• API: http://localhost:5000
→ Browser chặn vì khác origin!

Giải pháp – cấu hình CORS trong ASP.NET Core:
// Program.cs
builder.Services.AddCors(options => {
    options.AddPolicy("AllowAll", policy => {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

app.UseCors("AllowAll");  // Áp dụng CORS policy

// Hoặc chỉ cho phép domain cụ thể:
policy.WithOrigins("http://localhost:3000", "https://myapp.com")
      .AllowAnyMethod()
      .AllowAnyHeader();`
      }
    ]
  },
  {
    id: 8,
    title: "WCF – Windows Communication Foundation",
    icon: "🔌",
    color: "#0891b2",
    sections: [
      {
        heading: "WCF là gì?",
        content: `WCF (Windows Communication Foundation) là framework của Microsoft để xây dựng các service-oriented applications.

WCF cho phép:
• Xây dựng các service giao tiếp qua nhiều giao thức (HTTP, TCP, MSMQ...)
• Đảm bảo bảo mật, tin cậy, giao dịch
• Tích hợp với các hệ thống khác

So sánh khi nào dùng WCF vs REST:
• REST: web/mobile, JSON, đơn giản, hiện đại
• WCF: enterprise, phức tạp, cần transaction, legacy system

Đặc điểm nổi bật của WCF:
• Nhiều Message Patterns (one-way, request-reply, duplex)
• Nhiều Transport (HTTP, TCP, Named Pipes, MSMQ)
• Bảo mật nâng cao (WS-Security)
• Hỗ trợ AJAX và REST`
      },
      {
        heading: "ABC của WCF – Address, Binding, Contract",
        content: `Mỗi WCF Endpoint gồm 3 yếu tố (ABC):

A – Address (Địa chỉ): "Ở đâu?"
• URL của service
• Ví dụ: http://localhost:5000/CalculatorService

B – Binding (Cách kết nối): "Như thế nào?"
• Giao thức và mã hóa
• BasicHttpBinding: đơn giản, HTTP, tương thích cao
• NetTcpBinding: TCP, hiệu năng cao nhưng chỉ .NET
• WSHttpBinding: HTTP + WS-Security tiên tiến

C – Contract (Hợp đồng): "Cái gì?"
• Định nghĩa những gì service cung cấp
• ServiceContract: interface của service
• OperationContract: các method/operation
• DataContract: các kiểu dữ liệu trao đổi

Ví dụ:
[ServiceContract]
public interface ICalculatorService
{
    [OperationContract]
    double Add(double a, double b);

    [OperationContract]
    double Subtract(double a, double b);
}

[DataContract]
public class CalculationResult
{
    [DataMember]
    public double Result { get; set; }

    [DataMember]
    public string Operation { get; set; }
}`
      },
      {
        heading: "CoreWCF – WCF trên .NET hiện đại",
        content: `CoreWCF là project cộng đồng (hỗ trợ bởi Microsoft và .NET Foundation) port WCF lên .NET Core/.NET 5+.

Tại sao cần CoreWCF?
• WCF cũ chỉ chạy trên .NET Framework (Windows)
• CoreWCF chạy trên .NET Core → cross-platform
• Giúp migrate các hệ thống WCF cũ lên .NET mới

Giới hạn của CoreWCF:
• Không hỗ trợ đầy đủ như WCF gốc
• Thiếu MSMQ, Peer-to-Peer
• Chủ yếu phía server (client dùng System.ServiceModel)

Demo CoreWCF:
// Bước 1: Cài package
dotnet add package CoreWCF.Http

// Bước 2: Tạo interface
[ServiceContract]
public interface ICalculatorService
{
    [OperationContract]
    double Add(double a, double b);
}

// Bước 3: Implement service
public class CalculatorService : ICalculatorService
{
    public double Add(double a, double b) => a + b;
}

// Bước 4: Cấu hình Program.cs
builder.Services.AddServiceModelServices();
app.UseServiceModel(builder => {
    builder.AddService<CalculatorService>();
    builder.AddServiceEndpoint<CalculatorService, ICalculatorService>(
        new BasicHttpBinding(), "/CalculatorService.svc");
});

// Bước 5: Tạo client (dùng dotnet-svcutil)
dotnet tool install --global dotnet-svcutil
dotnet-svcutil http://localhost:5000/CalculatorService.svc?wsdl`
      }
    ]
  },
  {
    id: 9,
    title: "gRPC Service",
    icon: "⚡",
    color: "#7c3aed",
    sections: [
      {
        heading: "gRPC là gì?",
        content: `gRPC (gRPC Remote Procedure Calls) là framework RPC hiện đại, hiệu năng cao của Google.

Đặc điểm nổi bật:
• Nhanh: dùng Protocol Buffers (binary) thay JSON (text)
• Đa ngôn ngữ: C#, Java, Python, Go, Node.js...
• Contract-first: định nghĩa API trước bằng .proto file
• Hỗ trợ streaming (một chiều và hai chiều)
• Dùng HTTP/2

gRPC phù hợp cho:
• Microservices giao tiếp nội bộ
• Hệ thống cần hiệu năng cao
• Khi cần streaming real-time
• Polyglot systems (nhiều ngôn ngữ)`
      },
      {
        heading: "Protocol Buffers vs JSON",
        content: `Protocol Buffers (Protobuf) là ngôn ngữ serialize dữ liệu của Google.

So sánh:
| Tiêu chí      | JSON                   | Protocol Buffers       |
|---------------|------------------------|------------------------|
| Định dạng     | Text (human-readable)  | Binary (máy đọc)       |
| Kích thước    | Lớn hơn                | Nhỏ hơn (3-10x)        |
| Tốc độ parse  | Chậm hơn (CPU tốn nhiều) | Nhanh hơn             |
| Dễ debug      | Dễ đọc                 | Khó đọc hơn            |
| Schema        | Không bắt buộc         | Bắt buộc (.proto file) |

Ví dụ .proto file:
// greet.proto
syntax = "proto3";

service Greeter {
    rpc SayHello (HelloRequest) returns (HelloReply);
}

message HelloRequest {
    string name = 1;
}

message HelloReply {
    string message = 1;
}

Ví dụ Employee service:
syntax = "proto3";

service EmployeeService {
    rpc GetEmployee (EmployeeRequest) returns (Employee);
    rpc CreateEmployee (Employee) returns (Employee);
    rpc ListEmployees (Empty) returns (stream Employee);
    rpc UpdateEmployees (stream Employee) returns (stream Employee);
}`
      },
      {
        heading: "4 loại gRPC API",
        content: `gRPC hỗ trợ 4 pattern giao tiếp:

1. Unary RPC (Giống REST thông thường):
Client gửi 1 request → Server trả 1 response
rpc GetProduct (ProductRequest) returns (Product);

2. Server Streaming RPC:
Client gửi 1 request → Server trả về stream của nhiều responses
rpc ListProducts (Empty) returns (stream Product);
Dùng khi: tải danh sách lớn, real-time notifications

3. Client Streaming RPC:
Client gửi stream nhiều requests → Server trả 1 response
rpc UploadImages (stream ImageRequest) returns (UploadResponse);
Dùng khi: upload nhiều file, batch data

4. Bidirectional Streaming RPC:
Cả 2 bên gửi và nhận stream cùng lúc
rpc Chat (stream ChatMessage) returns (stream ChatMessage);
Dùng khi: chat real-time, game multiplayer`
      },
      {
        heading: "gRPC vs REST API",
        content: `| Tiêu chí        | REST API              | gRPC                   |
|-----------------|----------------------|------------------------|
| Giao thức       | HTTP/1.1             | HTTP/2                 |
| Định dạng       | JSON (text)          | Protocol Buffers (binary) |
| Hiệu năng       | Trung bình           | Cao hơn                |
| Streaming       | Hạn chế              | Hỗ trợ đầy đủ         |
| Browser support | Tốt                  | Cần gRPC-Web           |
| Dễ dùng         | Dễ                   | Phức tạp hơn           |
| Debug           | Dễ (Postman, curl)   | Khó hơn (cần tool)     |
| Phù hợp         | Public API, web/mobile | Microservices nội bộ  |

→ REST cho public API, gRPC cho internal microservices.

Cài đặt gRPC trong ASP.NET Core:
// Cài package:
dotnet add package Grpc.AspNetCore

// Program.cs:
builder.Services.AddGrpc();
app.MapGrpcService<GreeterService>();

// GreeterService.cs:
public class GreeterService : Greeter.GreeterBase
{
    public override Task<HelloReply> SayHello(
        HelloRequest request, ServerCallContext context)
    {
        return Task.FromResult(new HelloReply {
            Message = "Hello " + request.Name
        });
    }
}`
      }
    ]
  },
  {
    id: 10,
    title: "Kiến trúc Microservices",
    icon: "🏗️",
    color: "#059669",
    sections: [
      {
        heading: "Microservices là gì?",
        content: `Microservices là kiến trúc phần mềm chia ứng dụng thành nhiều service nhỏ, độc lập.

Đặc điểm của mỗi Microservice:
• Chức năng riêng biệt (chỉ làm 1 việc)
• Dữ liệu riêng (không chia sẻ database)
• Deploy độc lập
• Có thể dùng công nghệ khác nhau
• Team nhỏ phụ trách

Ví dụ ứng dụng E-commerce:
Monolith (cũ): 1 ứng dụng lớn chứa tất cả
Microservices (mới):
• User Service – quản lý tài khoản
• Product Service – quản lý sản phẩm
• Order Service – quản lý đơn hàng
• Payment Service – xử lý thanh toán
• Notification Service – gửi email/SMS

Lợi ích:
• Codebase nhỏ, dễ hiểu, dễ bảo trì
• Team làm việc độc lập
• Scale từng service riêng lẻ theo nhu cầu
• Deploy nhanh hơn (chỉ deploy service thay đổi)
• Fault isolation (1 service lỗi không sập cả hệ thống)`
      },
      {
        heading: "Giao tiếp trong Microservices",
        content: `Các service cần giao tiếp với nhau – có 2 kiểu chính:

Synchronous (Đồng bộ) – chờ phản hồi:
• HTTP/REST: phổ biến nhất
• gRPC: hiệu năng cao
• Client gửi request và CHỜ response

Asynchronous (Bất đồng bộ) – không chờ:
• Message Queue (RabbitMQ, Azure Service Bus)
• Event-driven
• Client gửi message và TIẾP TỤC làm việc

Ví dụ:
Synchronous: User Service → gọi Order Service và chờ kết quả
Asynchronous: Order Service → gửi message vào queue → Payment Service nhận và xử lý sau

Anti-pattern cần tránh:
// ❌ Sai: chuỗi request đồng bộ dài
ServiceA → ServiceB → ServiceC → ServiceD
(Nếu D chậm → cả chuỗi bị block)

// ✅ Đúng: dùng message queue
ServiceA → Queue ← ServiceB (xử lý khi sẵn sàng)

Kiểu receiver:
• Single receiver: 1 service nhận và xử lý (Command pattern)
• Multiple receivers: nhiều service nhận (Publish/Subscribe pattern)`
      },
      {
        heading: "Docker và Containers",
        content: `Docker là công cụ đóng gói ứng dụng thành container.

Container là gì?
• Gói ứng dụng + tất cả dependencies vào 1 "hộp"
• Chạy được trên mọi môi trường (dev, test, production)
• Nhẹ hơn VM (Virtual Machine)

VM vs Container:
| Tiêu chí    | Virtual Machine      | Container          |
|-------------|---------------------|-------------------|
| OS          | Có OS riêng         | Chia sẻ OS host  |
| Kích thước  | GB                  | MB                |
| Khởi động   | Phút                | Giây              |
| Hiệu năng   | Thấp hơn            | Gần như native    |

Dockerfile – tạo Docker image:
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY MyService.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app .
ENTRYPOINT ["dotnet", "MyService.dll"]

Các lệnh Docker cơ bản:
docker build -t myservice .        # Build image
docker images                       # Xem danh sách images
docker run -p 3000:80 myservice    # Chạy container
docker ps                           # Xem container đang chạy`
      },
      {
        heading: "Tạo Microservice với ASP.NET Core",
        content: `Các bước xây dựng microservice đơn giản:

Bước 1: Tạo project
dotnet new webapi -o MyMicroservice --no-https

Bước 2: Chạy service
cd MyMicroservice
dotnet run

Bước 3: Đóng gói bằng Docker
# Tạo Dockerfile
# Build image
docker build -t mymicroservice .

# Chạy container
docker run -it --rm -p 3000:80 mymicroservice

Bước 4: Test API
GET http://localhost:3000/WeatherForecast

Azure Service Fabric:
• Platform để deploy và quản lý microservices
• Stateless services: không lưu state, dùng external DB
• Stateful services: lưu state ngay trong service

Ecosystem của Microservices:
• API Gateway: một điểm vào duy nhất cho client
• Service Discovery: services tìm thấy nhau
• Load Balancer: phân tải
• Message Broker: giao tiếp async (RabbitMQ, Kafka)
• Monitoring: giám sát sức khỏe (Prometheus, Grafana)`
      }
    ]
  }
];

export default function App() {
  const [activeChapter, setActiveChapter] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const [search, setSearch] = useState("");

  const chapter = chapters[activeChapter];

  const filteredChapters = search
    ? chapters.filter(c =>
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.sections.some(s =>
          s.heading.toLowerCase().includes(search.toLowerCase()) ||
          s.content.toLowerCase().includes(search.toLowerCase())
        )
      )
    : chapters;

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Georgia, serif", background: "#0f1117" }}>
      {/* Sidebar */}
      <div style={{
        width: 280, minWidth: 280, background: "#16181f", borderRight: "1px solid #2a2d3a",
        display: "flex", flexDirection: "column", overflowY: "auto"
      }}>
        <div style={{ padding: "24px 16px 12px", borderBottom: "1px solid #2a2d3a" }}>
          <div style={{ fontSize: 11, fontFamily: "monospace", color: "#6b7280", letterSpacing: 2, marginBottom: 6 }}>PRN232</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.3 }}>Tài liệu học tập toàn diện</div>
          <div style={{ marginTop: 12 }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 Tìm kiếm..."
              style={{
                width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid #2a2d3a",
                background: "#0f1117", color: "#e2e8f0", fontSize: 13, boxSizing: "border-box",
                outline: "none"
              }}
            />
          </div>
        </div>
        <nav style={{ flex: 1, padding: "8px 0" }}>
          {filteredChapters.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => { setActiveChapter(chapters.indexOf(ch)); setExpandedSection(null); }}
              style={{
                display: "flex", alignItems: "center", gap: 12, width: "100%",
                padding: "10px 16px", border: "none", cursor: "pointer", textAlign: "left",
                background: activeChapter === chapters.indexOf(ch) ? "#1e2130" : "transparent",
                borderLeft: activeChapter === chapters.indexOf(ch) ? `3px solid ${ch.color}` : "3px solid transparent",
                transition: "all 0.15s"
              }}
            >
              <span style={{ fontSize: 20 }}>{ch.icon}</span>
              <div>
                <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace" }}>Chương {ch.id}</div>
                <div style={{ fontSize: 13, color: activeChapter === chapters.indexOf(ch) ? "#f1f5f9" : "#9ca3af", fontWeight: 500 }}>
                  {ch.title}
                </div>
              </div>
            </button>
          ))}
        </nav>
        <div style={{ padding: 16, borderTop: "1px solid #2a2d3a", fontSize: 11, color: "#374151" }}>
          {chapters.length} chương • {chapters.reduce((a, c) => a + c.sections.length, 0)} chủ đề
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: "auto", background: "#0f1117" }}>
        {/* Chapter header */}
        <div style={{
          padding: "40px 48px 32px",
          borderBottom: "1px solid #1e2130",
          background: "linear-gradient(135deg, #16181f 0%, #1a1d28 100%)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, background: chapter.color + "22",
              border: `2px solid ${chapter.color}44`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28
            }}>
              {chapter.icon}
            </div>
            <div>
              <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace", marginBottom: 4 }}>
                CHƯƠNG {chapter.id}
              </div>
              <h1 style={{ margin: 0, fontSize: 28, color: "#f1f5f9", fontWeight: 700 }}>{chapter.title}</h1>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {chapter.sections.map((s, i) => (
              <span
                key={i}
                onClick={() => setExpandedSection(expandedSection === i ? null : i)}
                style={{
                  padding: "4px 12px", borderRadius: 20, fontSize: 12,
                  background: expandedSection === i ? chapter.color + "33" : "#1e2130",
                  border: `1px solid ${expandedSection === i ? chapter.color + "66" : "#2a2d3a"}`,
                  color: expandedSection === i ? chapter.color : "#9ca3af",
                  cursor: "pointer", transition: "all 0.15s"
                }}
              >
                {s.heading}
              </span>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div style={{ padding: "32px 48px 64px" }}>
          {chapter.sections.map((section, i) => (
            <div
              key={i}
              style={{
                marginBottom: 24,
                borderRadius: 12,
                border: `1px solid ${expandedSection === i ? chapter.color + "44" : "#1e2130"}`,
                overflow: "hidden",
                transition: "all 0.2s"
              }}
            >
              {/* Section header */}
              <button
                onClick={() => setExpandedSection(expandedSection === i ? null : i)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "18px 24px", border: "none", cursor: "pointer", textAlign: "left",
                  background: expandedSection === i ? chapter.color + "11" : "#16181f",
                  transition: "background 0.15s"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: chapter.color + "22", border: `1px solid ${chapter.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: chapter.color, fontFamily: "monospace"
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 600, color: "#e2e8f0" }}>{section.heading}</span>
                </div>
                <span style={{ color: "#6b7280", fontSize: 18, transform: expandedSection === i ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  ▾
                </span>
              </button>

              {/* Section content */}
              {(expandedSection === i || expandedSection === null) && (
                <div style={{ padding: "0 24px 24px", background: expandedSection === i ? chapter.color + "05" : "#16181f" }}>
                  <div style={{ height: 1, background: "#1e2130", marginBottom: 20 }} />
                  <pre style={{
                    margin: 0, whiteSpace: "pre-wrap", fontFamily: "Georgia, serif",
                    fontSize: 15, lineHeight: 1.9, color: "#cbd5e1",
                    letterSpacing: 0.2
                  }}>
                    {section.content}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right mini-nav */}
      <div style={{
        width: 48, background: "#16181f", borderLeft: "1px solid #2a2d3a",
        display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 0", gap: 8
      }}>
        {chapters.map((ch) => (
          <button
            key={ch.id}
            onClick={() => { setActiveChapter(ch.id); setExpandedSection(null); }}
            title={ch.title}
            style={{
              width: 32, height: 32, borderRadius: 8, border: "none", cursor: "pointer",
              background: activeChapter === ch.id ? ch.color + "33" : "transparent",
              fontSize: 14, transition: "all 0.15s",
              outline: activeChapter === ch.id ? `2px solid ${ch.color}66` : "none"
            }}
          >
            {ch.icon}
          </button>
        ))}
      </div>
    </div>
  );
}