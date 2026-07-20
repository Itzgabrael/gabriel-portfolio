function About(){
    return(
        <section id="about" className="min-h-screen bg-slate-900 text-white px-8 py-20">
    <h1 className="text-5xl font-bold justify-center text-center mb-16 flex gap-3">
        <span className="text-white" >About</span>{""}
        <span className="text-cyan-400">Me</span>
    </h1>

    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-14">

       

        <div className="max-w-3xl">

            <p className="text-cyan-300 text-lg">
                Hi, I'm
            </p>

            <h2 className="text-4xl font-bold mt-2 mb-6">
                Ayeola Mayowa Gabriel
            </h2>

            <p className="text-slate-300 leading-8 mb-5">
                I'm a third-year Computer Science student with a passion for building clean, modern, and responsive web applications. I enjoy turning ideas into real projects that people can use, explore, and give feedback on.
            </p>

            <p className="text-slate-300 leading-8 mb-5">
                My main focus is frontend development with React, JavaScript, and Tailwind CSS, while I continue learning backend development with Java to become a well-rounded Full Stack Developer.
            </p>

            <p className="text-slate-300 leading-8 mb-5">
                So far, I've built projects such as LiteLife, a health and lifestyle tips application, and Food Recipes, a platform for discovering and sharing cooking ideas. Every project challenges me to improve my coding, design, and problem-solving skills.
            </p>

            <p className="text-slate-300 leading-8">
                Beyond web development, I'm also interested in game development and enjoy exploring new technologies. I believe the best software is created through teamwork, so I'm always excited to collaborate with other developers, learn from experienced programmers, and build meaningful products together.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">

                <span className="bg-cyan-500 text-slate-900 px-4 py-2 rounded-full font-semibold">
                    React
                </span>

                <span className="bg-cyan-500 text-slate-900 px-4 py-2 rounded-full font-semibold">
                    JavaScript
                </span>

                <span className="bg-cyan-500 text-slate-900 px-4 py-2 rounded-full font-semibold">
                    Tailwind CSS
                </span>

                <span className="bg-cyan-500 text-slate-900 px-4 py-2 rounded-full font-semibold">
                    Java
                </span>

                <span className="bg-cyan-500 text-slate-900 px-4 py-2 rounded-full font-semibold">
                    Git & GitHub
                </span>

            </div>
            <div className="mt-12 flex gap-4 md:justify-start6">
            <a
            href="#projects"
            className="inline-block border border px-8 py-3 text-white-500 font-semibold rounded-lg hover:bg-cyan-500 transition duration-300">View My Projects</a>
            <a
            href="#contact"
             className="border  px-8 py-3 inline-block bg-black-400 text-white-500 font-semibold rounded-lg hover:bg-cyan-500 transition duration-300">
                Get In Touch
            </a>
            </div>
        </div>

    </div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">

    <div className="bg-slate-800 p-6 rounded-xl text-center">
        <h2 className="text-4xl font-bold text-cyan-400">3+</h2>
        <p className="mt-2 text-slate-300">Projects Completed</p>
    </div>

    <div className="bg-slate-800 p-6 rounded-xl text-center">
        <h2 className="text-4xl font-bold text-cyan-400">3rd</h2>
        <p className="mt-2 text-slate-300">Year Computer Science Student</p>
    </div>

    <div className="bg-slate-800 p-6 rounded-xl text-center">
        <h2 className="text-4xl font-bold text-cyan-400">∞</h2>
        <p className="mt-2 text-slate-300">Always Learning</p>
    </div>

</div>
</section>
    );
}
export default About;