import { motion } from "framer-motion";
import skills from "../data/skills.json";
import { FaLaptopCode } from "react-icons/fa";

const Skills = () => {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: -80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="bg-[#07143f] px-[6%] md:px-[10%] py-20 md:py-24"
    >
      {/* Heading */}
      <h2 className="flex items-center justify-center gap-3 text-center text-[2.6rem] md:text-[4rem] font-bold text-white">
        <FaLaptopCode />
        Skills &<span className="text-[#ffe600]">Abilities</span>
      </h2>

      <p className="mt-5 text-center text-[1.4rem] md:text-[1.6rem] text-[#d4dbf5]">
        Technologies and tools I use to build scalable products.
      </p>

      {/* Container */}
      <div className="mt-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6"
        >
          {skills.map((skill) => (
            <motion.div
              variants={item}
              key={skill.name}
              className="rounded-4xl border border-white/10 bg-white/6 px-2 py-8 text-center shadow-[0_10px_25px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#4c74ff] hover:bg-[#18338f] hover:shadow-[0_18px_45px_rgba(34,90,255,0.25)]"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                loading="lazy"
                className="mx-auto h-12.5 w-12.5 md:h-14.5 md:w-14.5 object-contain"
              />

              <h3 className="mt-6 text-[1.7rem] font-medium text-white">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Skills;
