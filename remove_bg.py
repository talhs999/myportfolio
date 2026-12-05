import sys
from rembg import remove
from PIL import Image

def process_image(input_path, output_path):
    print(f"Processing {input_path}...")
    input_image = Image.open(input_path)
    output_image = remove(input_image)
    output_image.save(output_path)
    print(f"Saved to {output_path}")

if __name__ == "__main__":
    process_image("public/image.png", "public/image-nobg.png")
    process_image("public/hover.png", "public/hover-nobg.png")
    print("Done!")
