using CarPartsStore.API.Data;
using CarPartsStore.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net;
using System.Net.Mail;

namespace CarPartsStore.API.Controllers
{
    public class CallRequestDto
    {
        public string PhoneNumber { get; set; } = string.Empty;
        public string? Name { get; set; }
        public string? Category { get; set; }
        public string? Note { get; set; }
        public string? Email { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    public class UpdateCallRequestStatusDto
    {
        public bool IsContacted { get; set; }
        public string? ContactMethod { get; set; }
        public string? AdminNote { get; set; }
    }

    [ApiController]
    [Route("api/[controller]")]
    public class ContactController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;

        public ContactController(ApplicationDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        private static string NormalizePhoneNumber(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return string.Empty;
            var chars = raw.Trim().ToCharArray();
            for (int i = 0; i < chars.Length; i++)
            {
                if (chars[i] >= '\u06F0' && chars[i] <= '\u06F9')
                    chars[i] = (char)('0' + (chars[i] - '\u06F0'));
                else if (chars[i] >= '\u0660' && chars[i] <= '\u0669')
                    chars[i] = (char)('0' + (chars[i] - '\u0660'));
            }
            var digits = new string(chars.Where(char.IsDigit).ToArray());
            if (digits.StartsWith("0098") && digits.Length >= 14) return "0" + digits.Substring(4, 10);
            if (digits.StartsWith("98") && digits.Length >= 12) return "0" + digits.Substring(2, 10);
            if (digits.StartsWith("9") && digits.Length == 10) return "0" + digits;
            return digits;
        }

        [HttpPost("call-request")]
        public async Task<IActionResult> CreateCallRequest([FromBody] CallRequestDto request)
        {
            var normalizedPhone = NormalizePhoneNumber(request.PhoneNumber);
            if (string.IsNullOrWhiteSpace(normalizedPhone) || normalizedPhone.Length < 10)
            {
                return BadRequest(new { message = "شماره تلفن معتبر الزامی است." });
            }

            var entity = new CallRequest
            {
                PhoneNumber = normalizedPhone,
                Name = request.Name?.Trim(),
                Category = request.Category?.Trim(),
                Note = request.Note?.Trim(),
                Email = request.Email?.Trim(),
                CreatedAt = DateTime.UtcNow,
                IsContacted = false
            };

            _context.CallRequests.Add(entity);
            await _context.SaveChangesAsync();

            Console.WriteLine($"[CallRequest Received] #{entity.Id} From: {entity.PhoneNumber}, Name: {entity.Name}, Category: {entity.Category}, Note: {entity.Note}");

            // Send Email Notification in Background Task (non-blocking)
            var emailPayload = new CallRequestDto
            {
                PhoneNumber = entity.PhoneNumber,
                Name = entity.Name,
                Category = entity.Category,
                Note = entity.Note,
                Email = entity.Email,
                CreatedAt = entity.CreatedAt
            };
            _ = Task.Run(async () =>
            {
                await SendAdminNotificationEmailAsync(emailPayload);
            });

            return Ok(new
            {
                success = true,
                id = entity.Id,
                message = "درخواست استعلام شما با موفقیت ثبت گردید. کارشناسان واحد فروش پین‌پارت به زودی با شما تماس خواهند گرفت."
            });
        }

        [HttpGet("call-requests")]
        public async Task<IActionResult> GetCallRequests()
        {
            var list = await _context.CallRequests
                .OrderByDescending(r => r.CreatedAt)
                .ToListAsync();

            return Ok(list);
        }

        [HttpPatch("call-requests/{id:int}/status")]
        public async Task<IActionResult> UpdateCallRequestStatus(int id, [FromBody] UpdateCallRequestStatusDto dto)
        {
            var entity = await _context.CallRequests.FindAsync(id);
            if (entity == null)
            {
                return NotFound(new { message = "درخواست مورد نظر یافت نشد." });
            }

            entity.IsContacted = dto.IsContacted;
            entity.ContactedAt = dto.IsContacted ? DateTime.UtcNow : null;
            entity.ContactMethod = dto.IsContacted
                ? (string.IsNullOrWhiteSpace(dto.ContactMethod) ? "بررسی دستی" : dto.ContactMethod.Trim())
                : null;

            if (dto.AdminNote != null)
            {
                entity.AdminNote = dto.AdminNote.Trim();
            }

            await _context.SaveChangesAsync();
            return Ok(entity);
        }

        [HttpDelete("call-requests/{id:int}")]
        public async Task<IActionResult> DeleteCallRequest(int id)
        {
            var entity = await _context.CallRequests.FindAsync(id);
            if (entity == null)
            {
                return NotFound(new { message = "درخواست مورد نظر یافت نشد." });
            }

            _context.CallRequests.Remove(entity);
            await _context.SaveChangesAsync();
            return Ok(new { success = true });
        }

        private async Task SendAdminNotificationEmailAsync(CallRequestDto request)
        {
            try
            {
                var adminEmail = _configuration["EmailSettings:AdminEmail"] ?? "pinparts.ir@gmail.com";
                var smtpHost = _configuration["EmailSettings:SmtpHost"];
                var smtpPortStr = _configuration["EmailSettings:SmtpPort"];
                var smtpUser = _configuration["EmailSettings:SmtpUsername"];
                var smtpPass = _configuration["EmailSettings:SmtpPassword"];
                var enableSsl = bool.TryParse(_configuration["EmailSettings:EnableSsl"], out var ssl) && ssl;

                var subject = $"[استعلام عمده پین‌پارت] درخواست تماس جدید از {request.PhoneNumber}";
                var bodyHtml = $@"
                    <div dir='rtl' style='font-family: Tahoma, Arial, sans-serif; background-color: #f8fafc; padding: 25px; border-radius: 12px; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0;'>
                        <div style='background: linear-gradient(to right, #991b1b, #dc2626); color: white; padding: 15px 20px; border-radius: 8px; margin-bottom: 20px;'>
                            <h2 style='margin: 0; font-size: 18px;'>درخواست استعلام قیمت عمده و تماس جدید</h2>
                            <p style='margin: 5px 0 0 0; font-size: 13px; opacity: 0.9;'>پین‌پارت؛ تولید و پخش ملزومات خودرویی چراغ برق</p>
                        </div>
                        <table style='width: 100%; border-collapse: collapse; font-size: 14px;'>
                            <tr style='border-bottom: 1px solid #e2e8f0;'>
                                <td style='padding: 10px; font-weight: bold; width: 35%; color: #475569;'>شماره موبایل مشتری:</td>
                                <td style='padding: 10px; font-weight: bold; color: #dc2626; font-size: 16px; direction: ltr; text-align: right;'>{request.PhoneNumber}</td>
                            </tr>
                            <tr style='border-bottom: 1px solid #e2e8f0;'>
                                <td style='padding: 10px; font-weight: bold; color: #475569;'>نام متقاضی / فروشگاه:</td>
                                <td style='padding: 10px; color: #0f172a;'>{(string.IsNullOrWhiteSpace(request.Name) ? "ثبت نشده" : request.Name)}</td>
                            </tr>
                            <tr style='border-bottom: 1px solid #e2e8f0;'>
                                <td style='padding: 10px; font-weight: bold; color: #475569;'>دسته‌بندی یا خانواده خودرو:</td>
                                <td style='padding: 10px; color: #0f172a;'>{(string.IsNullOrWhiteSpace(request.Category) ? "عمومی / نامشخص" : request.Category)}</td>
                            </tr>
                            <tr style='border-bottom: 1px solid #e2e8f0;'>
                                <td style='padding: 10px; font-weight: bold; color: #475569;'>لیست اقلام یا توضیحات:</td>
                                <td style='padding: 10px; color: #0f172a;'>{(string.IsNullOrWhiteSpace(request.Note) ? "بدون توضیحات" : request.Note)}</td>
                            </tr>
                            <tr>
                                <td style='padding: 10px; font-weight: bold; color: #475569;'>زمان ثبت درخواست:</td>
                                <td style='padding: 10px; color: #64748b;'>{DateTime.UtcNow.AddHours(3.5):yyyy/MM/dd HH:mm} (به وقت تهران)</td>
                            </tr>
                        </table>
                        <div style='margin-top: 25px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center;'>
                            <a href='tel:{request.PhoneNumber}' style='display: inline-block; background-color: #dc2626; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 13px;'>تماس فوری با مشتری</a>
                        </div>
                    </div>
                ";

                if (!string.IsNullOrWhiteSpace(smtpHost) && !string.IsNullOrWhiteSpace(smtpUser) && !string.IsNullOrWhiteSpace(smtpPass))
                {
                    int port = int.TryParse(smtpPortStr, out var p) ? p : 587;
                    using var client = new SmtpClient(smtpHost, port)
                    {
                        Credentials = new NetworkCredential(smtpUser, smtpPass),
                        EnableSsl = enableSsl
                    };

                    using var mail = new MailMessage
                    {
                        From = new MailAddress(smtpUser, _configuration["EmailSettings:SenderName"] ?? "پین‌پارت"),
                        Subject = subject,
                        Body = bodyHtml,
                        IsBodyHtml = true
                    };

                    mail.To.Add(adminEmail);
                    await client.SendMailAsync(mail);
                    Console.WriteLine($"[Email Notification] Successfully sent call request email to: {adminEmail}");
                }
                else
                {
                    Console.WriteLine($"[Email Notification Logged] Call request from {request.PhoneNumber} ready to send. Target: {adminEmail}.");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[Email Notification Error] Could not send email: {ex.Message}");
            }
        }
    }
}
