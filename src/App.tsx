import { useState, type ChangeEvent, type FormEvent } from "react";
import Product from "./components/Product";
import Modal from "./components/ui/Modal";
import { formInputsList, productList } from "./data";
import Button from "./components/ui/Button";
import Input from "./components/ui/Input";
import type { IProduct } from "./interfaces";

const App = () => {
  const defaultProductObj = {
    title : "" ,
    description : "" , 
    imageURL : "",
    price : "",
    colors:[] ,
    category : {
      name: "" ,
      imageURL : ""
    }
  }
  // state & handler =================


  const [product ,setProduct] = useState<IProduct>(defaultProductObj)
  const [isOpen, setIsOpen] = useState(false);

  const  open = ()=> {setIsOpen(true);}

  const close = ()=> {setIsOpen(false);}
  const onChangeHandler = (event:ChangeEvent<HTMLInputElement>)=>{
  const {value , name} = event.target
  setProduct({
    ...product ,
    [name] : value
  })
  }
  const submitHandler = (event:FormEvent<HTMLFormElement>): void=>{
  event.preventDefault()
  console.log(product)
  }

  const onCancel =()=>{
    console.log("cancel")
    setProduct(defaultProductObj)
    close()

  }

  // Render =================
  const renderList = productList.map((product) => (
    <Product key={product.id} product={product} />
  ));
  const renderFormInput = formInputsList.map((input) => (
    <div className="flex flex-col  " key={input.id}>
      <label
        htmlFor={input.id}
        className=" mt-[1px] text-sm font-medium text-gray-700"
      >
        {input.label}
      </label>
      <Input type="text" name={input.name} id={input.id} value={product[input.name]} onChange={onChangeHandler} />
    </div>
  ));
  return (
    <main className="container mx-auto">
      <Button className="bg-indigo-700 hover:bg-indigo-800" onClick={open}>
        Add
      </Button>
      <div className=" m-4 p-3 rounded  grid  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-4">
        {renderList}
      </div>
      <Modal isOpen={isOpen} close={close} title="Add A New Product">
        <form className="space-y-2" onSubmit={submitHandler}>
          {renderFormInput}

          <div className="flex justify-center space-x-3">
            <Button
              className="bg-indigo-700 hover:bg-indigo-800 "
              width="w-full">
              Submit
            </Button>
            <Button className="bg-gray-400 hover:bg-gray-500 " width="w-full" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </main>
  );
};

export default App;

/* sm ==> md ==> lg ==> xl ==> 2xl ==> 3xl ====>  640   767 */
