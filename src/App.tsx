import {
  Box,
  Card,
  Flex,
  Heading,
  Text,
  Badge,
  Separator,
} from "@radix-ui/themes";
import {
  FaFacebookF,
  FaInstagram,
  FaLine,
  FaGithub,
  FaGraduationCap,
  FaTrophy,
} from "react-icons/fa";

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row px-6 md:px-10 py-10 gap-10">
        
        {/* LEFT SIDEBAR */}
        <aside className="md:w-1/3 lg:w-1/4 flex flex-col justify-between gap-10">
          <div className="space-y-6">
            <div>
              <Heading as="h1" size="5" className="text-slate-900">
                จรรญพร
                <br />
                ประเสริฐกุล
              </Heading>
              <div className="mt-2 flex items-center gap-2">
                <Badge radius="full" color="grass">EN</Badge>
                <Text size="2" className="text-slate-600">
                  Computer Engineering Student
                </Text>
              </div>
            </div>

            {/* NAV LINKS */}
            <nav className="space-y-2 text-sm tracking-wide">
              <a
                href="#about"
                className="block py-1 text-slate-600 hover:text-slate-900 hover:translate-x-1 transition"
              >
                — ABOUT
              </a>
              <a
                href="#achievements"
                className="block py-1 text-slate-600 hover:text-slate-900 hover:translate-x-1 transition"
              >
                — ACHIEVEMENTS
              </a>
              <a
                href="#skills"
                className="block py-1 text-slate-600 hover:text-slate-900 hover:translate-x-1 transition"
              >
                — SKILLS
              </a>
            </nav>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 text-xl text-slate-700">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/janyapron.prasertkui"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black transition"
            >
              <FaFacebookF />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/_x.net.x_/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black transition"
            >
              <FaInstagram />
            </a>

            {/* Line */}
            <a href="#" className="hover:text-black transition">
              <FaLine />
            </a>

            {/* Github */}
            <a
              href="https://github.com/Janyapro"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black transition"
            >
              <FaGithub />
            </a>
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="md:w-2/3 lg:w-3/4 space-y-10">
          
          {/* ABOUT SECTION */}
          <section id="about" className="space-y-4">
            <Text size="2" className="text-slate-700 leading-relaxed">
              In my free time, I enjoy playing basketball and staying active. 
              Sports help me build discipline, teamwork, and focus.
            </Text>

            <Text size="2" className="text-slate-700 leading-relaxed">
              I also love playing video games, which inspire my creativity and 
              strengthen my interest in technology and problem-solving.
            </Text>

            <Text size="2" className="text-slate-700 leading-relaxed">
              I am naturally cheerful and easygoing. I don&apos;t like putting too much
              pressure on myself and prefer a relaxed, comfortable environment. Even
              though I&apos;m not always confident, I&apos;m open to improving and growing
              over time.
            </Text>

            {/* EDUCATION */}
            <div className="mt-6 space-y-4">
              <Heading as="h2" size="3" className="text-slate-900">
                Education
              </Heading>

              <div className="space-y-4">
                <Flex gap="3">
                  <div className="mt-1 text-indigo-500">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <Text className="font-semibold text-slate-900">
                      Dhurakij Pundit University
                    </Text>
                    <Text size="2" className="text-slate-700">
                      B.Eng. in Computer Engineering
                    </Text>
                    <Text size="1" className="text-slate-500">
                      2024 — Present
                    </Text>
                  </div>
                </Flex>

                <Flex gap="3">
                  <div className="mt-1 text-indigo-500">
                    <FaGraduationCap />
                  </div>
                  <div>
                    <Text className="font-semibold text-slate-900">
                      Pongsawadi
                    </Text>
                    <Text size="2" className="text-slate-700">
                      Vocational Certificate
                    </Text>
                    <Text size="1" className="text-slate-500">
                      2019 — 2022
                    </Text>
                  </div>
                </Flex>
              </div>
            </div>
          </section>

          <Separator size="4" className="bg-slate-200" />

          {/* ACHIEVEMENTS SECTION */}
          <section id="achievements" className="space-y-4">
            <Heading
              as="h2"
              size="3"
              className="text-slate-900 flex items-center gap-2"
            >
              <FaTrophy className="text-yellow-500" />
              Achievements
            </Heading>

            <Card className="bg-white border border-slate-200 shadow-sm">
              <Box p="4" className="space-y-4">
                <div>
                  <Text size="2" className="text-slate-700 leading-relaxed">
                    • Competed in Royal Cup tournaments from 2018 to 2021.
                  </Text>
                  <Text size="1" className="text-slate-500 leading-relaxed">
                    เข้าร่วมการแข่งขันชิงถ้วยพระราชทาน ระหว่างปี 2018 – 2021
                  </Text>
                </div>

                <div>
                  <Text size="2" className="text-slate-700 leading-relaxed">
                    • Chosen as a school representative for Triam Udom Suksa
                    Pattanakarn Nonthaburi.
                  </Text>
                  <Text size="1" className="text-slate-500 leading-relaxed">
                    ได้รับคัดเลือกเป็นตัวแทนโรงเรียนเตรียมอุดมศึกษาพัฒนาการ นนทบุรี
                  </Text>
                </div>
              </Box>
            </Card>
          </section>

          <Separator size="4" className="bg-slate-200" />

          {/* SKILLS SECTION */}
          <section id="skills" className="space-y-4 pb-10">
            <Heading as="h2" size="3" className="text-slate-900">
              Skills
            </Heading>

            <Card className="bg-white border border-slate-200 shadow-sm">
              <Box p="4" className="space-y-3">
                {/* PROGRAMMING */}
                <Text className="font-semibold text-sm text-slate-900">
                  Programming (Beginner)
                </Text>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge radius="full" color="gray">
                    Python — Beginner
                  </Badge>
                  <Badge radius="full" color="gray">
                    Java — Beginner
                  </Badge>
                  <Badge radius="full" color="gray">
                    Lua — Beginner
                  </Badge>
                  <Badge radius="full" color="gray">
                    SQL — Beginner
                  </Badge>
                </div>

                <Separator size="3" className="bg-slate-200 my-2" />

                {/* OTHER SKILLS */}
                <Text className="font-semibold text-sm text-slate-900">
                  Tools &amp; Other Skills
                </Text>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge radius="full" color="gray">
                    Microsoft Word — Basic
                  </Badge>
                  <Badge radius="full" color="gray">
                    Excel — Basic
                  </Badge>
                  <Badge radius="full" color="gray">
                    PowerPoint — Basic
                  </Badge>
                  <Badge radius="full" color="gray">
                    Teamwork — Basic
                  </Badge>
                  <Badge radius="full" color="gray">
                    Fast Learner — Beginner
                  </Badge>
                </div>

                <Separator size="3" className="bg-slate-200 my-2" />

                {/* LANGUAGES */}
                <Text className="font-semibold text-sm text-slate-900">
                  Languages
                </Text>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge radius="full" color="gray">
                    Thai — Native
                  </Badge>
                  <Badge radius="full" color="gray">
                    English — Beginner
                  </Badge>
                </div>
              </Box>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
