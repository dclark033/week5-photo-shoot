export default function Image({img_file,alt}) {

    return (
        <img src={`/src/assets/images/${img_file}`}
        alt={alt}
        className="img-animal"
        ></img>
    );
}