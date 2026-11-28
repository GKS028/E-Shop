using server.Entities;
using server.Interface.Repository;
using server.Interface.Services;

namespace server.Services
{
    public class ImageService : IImageService
    {
        private readonly IWebHostEnvironment environment;
        private readonly IImageRepository imageRepository;  

        public ImageService(IWebHostEnvironment environment,IImageRepository imageRepository)
        {
            this.environment = environment;
            this.imageRepository = imageRepository;
        }
        public async Task DeleteImageAsync(int Id)
        {
            Image image=await imageRepository.GetByIdAsync(Id);
            if(image==null)
                throw new ArgumentNullException("Image not found with id {Id}");

            var contentPath=environment.ContentRootPath;
            var imagePath = Path.Combine(contentPath, "Uploads");
            var fileNameWithPath = Path.Combine(imagePath, image.ImageUrl);

            if (File.Exists(fileNameWithPath))
            {
                File.Delete(fileNameWithPath);
            }

            // Do not delete or update the Image database record here. Deleting or clearing
            // it can cause foreign-key update errors when related entities require the
            // ImageId column to be non-nullable. Leave the DB record in place and only
            // remove the physical file.
        }

        public async Task<Image> SaveImageAsync(IFormFile file)
        {
            if(file == null)
                throw new ArgumentNullException("File is null or empty");

            var contentPath=environment.ContentRootPath;
            var imagePath = Path.Combine(contentPath, "Uploads");

            if (!Directory.Exists(imagePath))
                Directory.CreateDirectory(imagePath);

            var imageName = file.FileName;
            var imageExt=Path.GetExtension(imageName);
            var fileName = $"{Guid.NewGuid().ToString()}{imageExt}";

            var fileNameWithPath = Path.Combine(imagePath, fileName);

            using var fileStream = new FileStream(fileNameWithPath, FileMode.Create);

            await file.CopyToAsync(fileStream);

            Image image = new Image()
            {
                ImageUrl = fileName,
                ImageName = imageName,
                ImageNameExt = imageExt
            };

            await imageRepository.AddAsync(image);

            return image;
        }
    }
}
