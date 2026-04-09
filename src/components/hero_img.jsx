import img1 from "../assets/winterImg3.jpg"
import img2 from "../assets/winterImg4.jpg"
import img3 from "../assets/springImg.jpg"
import img4 from "../assets/image1.avif";
import img5 from "../assets/summerImg2.jpg"
import img6 from "../assets/summerImg3.jpg"
import img7 from "../assets/summerImg4.jpg"
import img8 from "../assets/monsoonImg1.avif"
import img9 from "../assets/monsoonImg2.jpg"
import img10 from "../assets/autumnImg.jpg"
import img11 from "../assets/winterImg1.webp"
import img12 from "../assets/winterImg2.webp"
export default function Hero(props){
    const months = ["January", "February", "March", "April","May", "June", "July", "August",
    "September", "October", "November", "December"];
    const imgs = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12]
  return (
    <div className="relative max-w-3xl aspect-[16/9] overflow-hidden">
      <div
        className="absolute inset-0 bg-amber-200"
        style={{
          clipPath:
            "polygon(0 0,100% 0,100% 80%,85% 100%,70% 80%,40% 100%,20% 80%,0 100%)",
        }}
      ></div>
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 0,100% 0,100% 60%,40% 100%,0 60%)",
        }}
      >
        <img src={imgs[props.month]} className="w-full h-full object-cover" />
      </div>
      <div className="absolute right-1/9 md:top-3/4 text-right top-1/5 w-full z-10">
        <h2 className="text-2xl font-bold md:text-gray-800 text-white">
          {props.year}
        </h2>
        <p className="text-xl md:text-gray-600 font-semibold text-amber-50">
          {months[props.month]}
        </p>
      </div>

    </div>
  );
}