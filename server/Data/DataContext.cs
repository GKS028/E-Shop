using System.Reflection.Emit;
using JWT_Auth.Entities;
using JWT_Auth.Entities;
using Microsoft.EntityFrameworkCore;
using server.Entities;

namespace JWT_Auth.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        public DbSet<User> users { get; set; }
        public DbSet<Brand> Brands { get; set; }

        public DbSet<Category> Categories { get; set; }

        public DbSet<Product> Products { get; set; }

        public DbSet<ProductReview> ProductReviews { get; set; }

        public DbSet<Image> Images { get; set; }

        public DbSet<Wishlist> Wishlists { get; set; }

        public DbSet<WhishListItem> WhishListItems { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>(entity =>
            {
                entity.Property(p => p.OriginalPrice)
                .HasPrecision(18, 2);

                entity.Property(p => p.DiscountPercentage)
                   .HasColumnType("decimal(5,2)")
                   .IsRequired(false);
                entity.Property(p => p.DiscountAmount)
                    .HasColumnType("decimal(18,2)")
                    .IsRequired(false);


            } );
                

            modelBuilder.Entity<Product>()
                .HasOne(p => p.Thumbnail)
                .WithOne(i=>i.Product)
                .HasForeignKey<Product>(p => p.ThumbnailId)
                .OnDelete(DeleteBehavior.SetNull);

            modelBuilder.Entity<Category>()
                .HasOne(p => p.Image)
                .WithOne(i => i.Category)
                .HasForeignKey<Category>(c => c.ImageId)
                .OnDelete(DeleteBehavior.SetNull);

            modelBuilder.Entity<Brand>()
                .HasOne(p => p.Image)
                .WithOne(i => i.Brand)
                .HasForeignKey<Brand>(c => c.ImageId)
                .OnDelete(DeleteBehavior.SetNull);




            base.OnModelCreating(modelBuilder);
        }


    }
}
