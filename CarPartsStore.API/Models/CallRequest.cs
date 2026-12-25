using System.ComponentModel.DataAnnotations;

namespace CarPartsStore.API.Models
{
    public class CallRequest
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(30)]
        public string PhoneNumber { get; set; } = string.Empty;

        [MaxLength(150)]
        public string? Name { get; set; }

        [MaxLength(150)]
        public string? Category { get; set; }

        [MaxLength(1000)]
        public string? Note { get; set; }

        [MaxLength(150)]
        public string? Email { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public bool IsContacted { get; set; } = false;

        public DateTime? ContactedAt { get; set; }

        [MaxLength(50)]
        public string? ContactMethod { get; set; }

        [MaxLength(500)]
        public string? AdminNote { get; set; }
    }
}
