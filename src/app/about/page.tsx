import { Metadata } from 'next'
import { Partners } from '@/components/home/partners'
import { Advantages } from '@/components/home/advantages'
import { CTA } from '@/components/home/cta'
import { Microscope, Dna, Database, FileText, GraduationCap, PenTool, FlaskConical, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about SciX Solutions - where science meets clarity. Integrated wet-to-dry lab research and scientific publishing with precision every time.',
}

const values = [
  {
    icon: Shield,
    title: 'Scientific Integrity',
    description: 'We uphold the highest standards of research ethics. No data fabrication, selective reporting, or questionable practices.',
  },
  {
    icon: RefreshCw,
    title: 'Reproducible Methods',
    description: 'Every pipeline, protocol, and workflow is fully documented and reproducible for independent verification.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'We work as an extension of your team. Transparent communication, explanatory debriefings, and knowledge transfer.',
  },
  {
    icon: Shield,
    title: 'Data Confidentiality',
    description: 'Strict NDA protocols protect your proprietary data, unpublished results, and intellectual property.',
  },
]

const team = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Founder & Chief Scientific Officer',
    expertise: 'Molecular Biology, Genomics, Bioinformatics',
    bio: 'PhD in Molecular Genetics with 15+ years in academic and industry research. Published 50+ peer-reviewed papers.',
  },
  {
    name: 'Dr. Michael Rodriguez',
    role: 'Head of Bioinformatics',
    expertise: 'Computational Biology, NGS Analysis, Pipeline Development',
    bio: 'PhD in Computational Biology. Built scalable bioinformatics pipelines for major research institutions.',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Lead Scientific Writer',
    expertise: 'Academic Writing, Systematic Reviews, Grant Writing',
    bio: 'PhD in Biomedical Sciences. Authored 100+ manuscripts and successful grant applications totaling $10M+.',
  },
]

import { Shield, RefreshCw, Users } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-4">About SciX Solutions</h1>
          <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
            Where Science Meets Clarity — Integrated Wet-to-Dry Lab Research & Scientific Publishing
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-6">Our Mission</h2>
              <p className="text-lg text-secondary-600 mb-4">
                SciX Solutions is a dedicated scientific contract research and documentation partner. We deliver complete,
                rigorous end-to-end solutions bridging benchtop molecular biology and genetics assays to high-throughput
                bioinformatics, multi-omics analytics, academic dissertation assistance, and international peer-reviewed publication.
              </p>
              <p className="text-lg text-secondary-600 mb-4">
                Founded on the principle that scientific excellence requires both technical precision and clear communication,
                we serve researchers, clinicians, academics, and innovators worldwide with virtual consultations and
                confidential, reproducible methodologies.
              </p>
              <p className="text-lg text-secondary-600">
                Our tagline <span className="font-semibold text-primary-600">"Precision EveryTime"</span> reflects our commitment
                to delivering accurate, reliable, and publication-ready results for every engagement.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-primary-600 text-white">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold">500+</p>
                  <p className="text-primary-100">Projects Delivered</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary-900 text-white">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold">50+</p>
                  <p className="text-secondary-300">Publications Supported</p>
                </CardContent>
              </Card>
              <Card className="bg-accent-600 text-white">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold">95%</p>
                  <p className="text-accent-100">Client Satisfaction</p>
                </CardContent>
              </Card>
              <Card className="bg-green-600 text-white">
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold">24/7</p>
                  <p className="text-green-100">Data Confidentiality</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="border-t border-secondary-200 pt-20 mb-20">
            <h2 className="text-3xl font-bold text-secondary-900 text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="border-secondary-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 mx-auto mb-4">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900 mb-2">{value.title}</h3>
                    <p className="text-secondary-600">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl font-bold text-secondary-900 text-center mb-12">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="border-secondary-200 text-center">
                  <CardContent className="pt-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-100 text-primary-600 mx-auto mb-4 text-2xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900">{member.name}</h3>
                    <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-secondary-500 mb-4">{member.expertise}</p>
                    <p className="text-secondary-600 text-sm">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="border-t border-secondary-200 pt-20">
            <h2 className="text-3xl font-bold text-secondary-900 text-center mb-12">Service Verticals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Microscope, title: 'Experimental Design', color: 'bg-blue-100 text-blue-600' },
                { icon: Dna, title: 'Molecular Biology', color: 'bg-green-100 text-green-600' },
                { icon: Database, title: 'Sequencing Analysis', color: 'bg-purple-100 text-purple-600' },
                { icon: FileText, title: 'Bioinformatics', color: 'bg-orange-100 text-orange-600' },
                { icon: GraduationCap, title: 'Academic Research', color: 'bg-red-100 text-red-600' },
                { icon: PenTool, title: 'Scientific Writing', color: 'bg-teal-100 text-teal-600' },
                { icon: FlaskConical, title: 'Diagnostic Opt.', color: 'bg-pink-100 text-pink-600' },
                { icon: Award, title: 'Grant Structuring', color: 'bg-indigo-100 text-indigo-600' },
              ].map((item, index) => (
                <Card key={index} className="border-secondary-200 text-center">
                  <CardContent className="pt-6">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color} mx-auto mb-4`}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-secondary-900">{item.title}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Partners />
      <Advantages />
      <CTA />
    </>
  )
}