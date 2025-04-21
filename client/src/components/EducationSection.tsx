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
      institution: "Stanford University",
      degree: "Master of Science in Computer Science",
      period: "2018 - 2020",
      description: "Specialized in Artificial Intelligence and Machine Learning. Research assistant in the Natural Language Processing lab.",
      achievements: ["GPA: 3.9/4.0", "Best Research Paper Award", "Graduate Student Fellowship"]
    },
    {
      id: "edu2",
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science in Computer Science",
      period: "2014 - 2018",
      description: "Focused on Software Engineering and Data Structures. Active member of the Competitive Programming Club.",
      achievements: ["GPA: 3.8/4.0", "Dean's Honor List", "ACM Programming Contest - 2nd Place"]
    }
  ];

  // Certification data
  const certificationsData = [
    {
      id: "cert1",
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2021",
      description: "Comprehensive understanding of AWS architecture best practices, with expertise in designing, deploying, and managing applications on AWS.",
      skills: ["Cloud Architecture", "AWS Services", "Security", "Networking"]
    },
    {
      id: "cert2",
      name: "Google Professional Data Engineer",
      issuer: "Google Cloud",
      date: "2020",
      description: "Expertise in designing, building, and maintaining data processing systems with a focus on security, reliability, and scalability.",
      skills: ["Big Data", "Machine Learning", "Data Processing", "GCP Services"]
    },
    {
      id: "cert3",
      name: "Microsoft Certified: Azure Developer Associate",
      issuer: "Microsoft",
      date: "2019",
      description: "Skills in developing cloud solutions using Azure services, including storage, security, compute, and web services.",
      skills: ["Azure Functions", "App Service", "CosmosDB", "DevOps"]
    }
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