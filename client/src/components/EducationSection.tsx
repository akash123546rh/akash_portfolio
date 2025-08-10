import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const EducationSection: React.FC = () => {
  // Education data
  const educationData = [
    {
      id: "edu1",
      institution: "Malviya National Institute of Technology Jaipur",
      degree: "Computer science and Engineering",
      period: "2022 - 2026",
      description: "Specialized in web development and machine learning,DSA,OOps,python c,c++ programming language",
      achievements: ["CGPA: 7.17/10.0"]
    },
    {
      id: "edu2",
      institution: "Government Senior secondary School Dadabari kota",
      degree: "12th standard",
      period: "2020-2021",
      description: "Good knowledge of pcm,and high discipline student",
      achievements: ["Percentage: 97.40/100.0", "Highest percentage in school"]
    },
      {
      id: "edu2",
      institution: "Government Senior secondary School Mahaveer Nagar III kota kota",
      degree: "10th standard",
      period: "2018-2019",
      description: "High discipline student",
      achievements: ["Percentage: 94.33/100.0", "District merit list"]
    },
  ];

  // Certification data
  const certificationsData = [
    {
      id: "cert1",
      name: "Web Development",
      issuer: "IIT Guhavati",
      date: "2023",
      description: "I have involved mern stack project.These project are the industry level",
      skills: ["Html","CSS","javascript","React","Bootstrap","Node.js","Express.js","Mongodb databse","sql"]
    },
    {
      id: "cert2",
      name: "English spoken",
      issuer: "Josh Talks",
      date: "2024",
      description: "Excellent communicstion skills",
      skills: ["Goofd communication skill in english"]
    },
  ];

  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="font-heading font-bold text-3xl md:text-4xl mb-4"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Education & <span className="text-primary dark:text-primary">Certifications</span>
          </motion.h2>
          <motion.p 
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My academic background and professional certifications
          </motion.p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <Tabs defaultValue="education" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="education" className="text-lg py-3">Education</TabsTrigger>
              <TabsTrigger value="certifications" className="text-lg py-3">Certifications</TabsTrigger>
            </TabsList>
            
            {/* Education Tab Content */}
            <TabsContent value="education" className="space-y-6">
              {educationData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl font-bold">{item.institution}</CardTitle>
                          <CardDescription className="text-lg font-medium mt-1">{item.degree}</CardDescription>
                        </div>
                        <Badge variant="outline" className="text-sm font-normal py-1">{item.period}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                      <div>
                        <h4 className="font-medium mb-2">Achievements:</h4>
                        <ul className="space-y-1 list-disc pl-5">
                          {item.achievements.map((achievement, i) => (
                            <li key={i} className="text-slate-600 dark:text-slate-400">{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
            
            {/* Certifications Tab Content */}
            <TabsContent value="certifications" className="space-y-6">
              {certificationsData.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="glass shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl font-bold">{cert.name}</CardTitle>
                          <CardDescription className="text-lg font-medium mt-1">{cert.issuer}</CardDescription>
                        </div>
                        <Badge variant="outline" className="text-sm font-normal py-1">{cert.date}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-slate-600 dark:text-slate-400">{cert.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {cert.skills.map((skill, i) => (
                          <Badge key={i} variant="secondary" className="px-3 py-1">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;