import type { IProduct } from "../interfaces";
import { textSlicer } from "../utils/function";
import Image from "./Image";
import Button from "./ui/Button";

interface IProps {
  product: IProduct;
}

const Product = ({ product }: IProps) => {
  const { title, description, imageURL, category } = product;

  return (
    <div className="border rounded-md p-3 flex flex-col h-[420px]">

      {/* Image */}
      <Image
        imageUrl={imageURL}
        className="w-full h-40 object-cover rounded-md"
        alt="product"
      />

      {/* Title */}
      <h2 className="mt-2 font-bold text-sm line-clamp-2 min-h-[40px]">
        {title}
      </h2>

      {/* Description */}
      <p className="text-xs text-gray-600 mt-1 line-clamp-3 min-h-[60px]">
        {textSlicer(description)}
      </p>

      {/* Colors */}
      <div className="flex gap-2 my-2">
        <span className="w-4 h-4 bg-red-600 rounded-full cursor-pointer" />
        <span className="w-4 h-4 bg-blue-600 rounded-full cursor-pointer" />
        <span className="w-4 h-4 bg-yellow-600 rounded-full cursor-pointer" />
      </div>

      {/* Price + Category */}
      <div className="flex items-center justify-between mt-auto">
        <p className="font-semibold">$500,000</p>

        <Image
          imageUrl={category.imageURL}
          className="w-8 h-8 rounded-full object-cover"
          alt={category.name}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-2">
        <Button className="bg-indigo-700 w-full">
          EDIT
        </Button>
        <Button className="bg-red-700 w-full">
          DELETE
        </Button>
      </div>

    </div>
  );
};

export default Product;