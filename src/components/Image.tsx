interface IProps {
    imageUrl  : string ,
    alt : string , 
    className : string
}

const Image = ({imageUrl , alt , className} : IProps) => {
  return (
      <img
        src={imageUrl}
        className={className}
        alt={alt}
      />
  )
}

export default Image