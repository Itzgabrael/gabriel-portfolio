import gabrielImage from "../assets/gabriel.jpg";
import{TypeAnimation,} from
"react-type-animation";
function Hero(){
return(
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-24 bg-grid">
        <div className="max-w-xl text-center md:text-left">
            <p className="text-cyan-400 text-xl">
                Hello, I'm
            </p>
            <h1 className="text-blue-500 text-4xl md:text-5xl font-bold mt-2">Ayeola Mayowa Gabriel</h1>
            <TypeAnimation
            sequence={[
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Creative Developer",
                2000,
                "Aspiring Full Stack Developer"
            ]}
            wrapper="h2"
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-3xl text-gray-400 mt-4"></TypeAnimation>
            <p className="text-gray-500 text-lg  mt-6 leading-8">
                I build a responsive and modern web application using React, Tailwind CSS and JavaScript. I'm currently expanding my skills towrards full-stack development with Java.
            </p>
            <div className="mt-8 flex gap-4 justify-center md:justify-start">
                <a
                href="#contact"
                 className="bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-900">
                    Let's Connect
                </a>
                <button className="border border-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-500">
                    Download CV
                </button>
            </div>
        </div>
        <div className="w-56 h-56 md:w-70 md:h-70 rounded-full overflow-hidden bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-4xl font-bold text-black">
             <img 
                        src={gabrielImage}
                        alt="Ayeola Mayowa Gabriel"
                        className="w-56 h-56 md:w-70 md:h-70 object-cover object-[center_5%] rounded-full"
                        />
        </div>
    </section>
);
}
export default Hero;