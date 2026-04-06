export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4 text-gray-900">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden">

        <header className="bg-gray-900 text-white px-8 py-10">
          <h1 className="text-4xl font-bold">Alejandro Quevedo Torrico</h1>
          <p className="mt-3 text-sm text-gray-300">
            Tampa, FL | tuemail@usf.edu | linkedin.com/in/alejandro-quevedo-torrico-16b413393
          </p>
          <p className="mt-4 text-sm text-gray-200">
            Business Analytics and Information Systems student at the University of South Florida with strong interest in data analytics, business technology, and problem solving. Motivated to develop technical and analytical skills through academic projects an
          </p>
        </header>

        <section className="px-8 py-6">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-2 mb-4">
            Education
          </h2>
          <p className="font-semibold">University of South Florida</p>
          <p className="text-gray-700">B.S. Business Analytics and Information Systems</p>
        </section>

        <section className="px-8 py-6">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-2 mb-4">
            Experience
          </h2>
          <p className="font-semibold">Technical Support & Marketing Assistant</p>
          <p className="text-sm text-gray-500">Jan 2023 – Jul 2024</p>
          <ul className="list-disc pl-5 mt-2 text-gray-700">
           <li>Provided technical support by troubleshooting basic system and device issues</li>
           <li>Assisted in marketing activities including customer communication and promotions</li>
           <li>Collaborated with team members to improve service efficiency and customer experience</li>
          </ul>
        </section>

        <section className="px-8 py-6">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-2 mb-4">
            Skills
          </h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>HTML, CSS, JavaScript</li>
            <li>React, Next.js</li>
            <li>SQL</li>
            <li>English & Spanish</li>
          </ul>
        </section>

        <section className="px-8 py-6">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-2 mb-4">
            Projects
          </h2>
          <ul className="list-disc pl-5 text-gray-700">
            <li>Portfolio Website</li>
            <li>Product Dashboard</li>
            <li>SQL Database Projects</li>
          </ul>
        </section>

      </div>
    </main>
  );
}