"use client"

import { motion } from "framer-motion"

const services = [
  "Lyerje të brendshme dhe të jashtme",
  "Punime me gips dhe knauf",
  "Rregullim dhe dekorim muresh",
  "Renovime të plota",
]

export default function AboutPage() {
  return (
    <div className="pt-20 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-center">
            Në çdo hapësirë, muret tregojnë cilësinë e punës.
          </h1>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Në Uni Dizajn, ne nuk bëjmë vetëm lyerje — ne krijojmë sipërfaqe të
            pastra, të drejta dhe të qëndrueshme.
          </p>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-gray-700 leading-relaxed mb-6">
              Shumë objekte përballen me mure të pabarabarta, punë jo të pastër,
              dhe bojë që bie pas pak kohe. Këto ndodhin kur procesi nuk ndiqet
              si duhet. Tek ne, çdo projekt realizohet hap pas hapi, me standard
              profesional.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Fillojmë nga baza: muret me bllok ose tullë janë të ashpra dhe jo
              të gatshme për lyerje. Aplikojmë malter për të rrafshuar
              sipërfaqen dhe për të krijuar një bazë të fortë. Pas tharjes,
              vazhdojmë me glet, ku bëhet rregullimi i imtë dhe lëmimi i murit.
              Ky është hapi ku dallon cilësia.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Më pas aplikojmë primer, që siguron lidhje të fortë të bojës dhe
              shmang njollat. Në fund, realizojmë lyerjen me dy shtresa, duke
              përdorur materiale cilësore dhe teknikë profesionale. Çdo detaj
              kontrollohet — nga qoshet deri tek vijat e tavanit.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-semibold mb-4">Çfarë ofrojmë</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
              {services.map((service) => (
                <li key={service} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-gray-900" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              Ne dallojmë sepse punojmë pastër, respektojmë afatet dhe i
              kushtojmë rëndësi çdo detaji. Nga përvoja jonë, problemet më të
              mëdha vijnë kur anashkalohet primeri ose nuk bëhet lëmimi si
              duhet.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Një mur i përgatitur mirë bën që edhe bojërat më të thjeshta të
              duken perfekte. Në hapësira me lagështi, përdorim bojë kundër
              mykut për mbrojtje afatgjatë.
            </p>
            <p className="text-gray-900 font-medium text-xl leading-relaxed">
              Nëse doni një punë që duket profesionale dhe zgjat me vite — na
              kontaktoni sot. Uni Dizajn — transformojmë hapësirën tuaj.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
