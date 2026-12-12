import { Award, Boxes, Code2, GraduationCap, Server, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Web",
    description:
      "React, Next.js and TypeScript up front; Node.js, Express and Python behind it.",
  },
  {
    icon: Boxes,
    title: "Odoo ERP",
    description:
      "39 custom Odoo 17 modules for accounting, HR and payroll, purchasing and logistics.",
  },
  {
    icon: Server,
    title: "Servers & DevOps",
    description:
      "Ubuntu, Nginx, Docker, AWS and Terraform, with backups and hardening built in.",
  },
  {
    icon: Users,
    title: "Teaching",
    description: "Taught HTML, CSS and JavaScript to 50+ students.",
  },
];

const credentials = [
  {
    icon: GraduationCap,
    title: "B.Sc. in Computer Science – Software Engineering",
    org: "Menoufia University · GPA 3.48",
    date: "2020 – 2024",
  },
  {
    icon: Award,
    title: "DevOps Track",
    org: "Route Academy",
    date: "Jul 2026 – Present",
  },
  {
    icon: Award,
    title: "Software Engineering & Database Management Certificate",
    org: "Ministry of Defense – Chemical Warfare Department",
    date: "Dec 2025",
  },
  {
    icon: Award,
    title: "Full Stack Web Development – Summer Training",
    org: "ITI (Information Technology Institute)",
    date: "2 certificates",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a web developer with 3+ years of experience building web
                applications end to end, from the database to the interface. I
                started out freelancing for international clients on Upwork,
                where every job closed with 5.0-star feedback, and teaching
                HTML, CSS and JavaScript to 50+ students.
              </p>
              <p>
                Since February 2026 I've worked full-time at Measuresoft,
                developing and running a multi-company Odoo 17 ERP used daily
                by 150+ employees, plus the Linux server it runs on. Before that
                I worked on the digital transformation of Menoufia University
                Hospitals as an ERP system developer.
              </p>
              <p>
                Outside work I build my own products, like Tabee, a
                clinic-management platform, and I'm in Route Academy's DevOps
                track, building AWS infrastructure with Terraform and shipping
                apps with Docker.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to create digital experiences that are not just
                functional, but truly delightful — products that users love to
                use and developers love to maintain."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights, education and certificates */}
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="glass p-6 rounded-2xl animate-fade-in"
                  style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass p-6 rounded-2xl animate-fade-in animation-delay-500">
              <h3 className="text-sm font-medium tracking-wider uppercase text-secondary-foreground mb-4">
                Education & Certificates
              </h3>
              <ul className="space-y-4">
                {credentials.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <item.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-medium text-sm">{item.title}</span>
                        <span className="text-xs text-primary whitespace-nowrap">
                          {item.date}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.org}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
