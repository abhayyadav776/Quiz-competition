import { useLocation, useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { motion } from 'framer-motion';
import { FaDownload, FaHome } from 'react-icons/fa';

export default function QuizResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const pdfRef = useRef();

  // If no state, redirect (user arrived directly via URL)
  if (!location.state || !location.state.resultData) {
    return (
      <div className="min-h-screen bg-crayon-blue flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl font-black font-crayon text-white mb-6">No Results Found</h2>
        <button onClick={() => navigate('/')} className="px-6 py-3 bg-white border-4 border-black font-bold text-xl rounded-2xl shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-gray-100">
          Go Home
        </button>
      </div>
    );
  }

  const { resultData, quizData } = location.state;

  const downloadPDF = () => {
    const input = pdfRef.current;
    
    // hide buttons during screenshot
    const oldStyle = input.style.cssText;
    
    html2canvas(input, { scale: 2, windowWidth: input.scrollWidth, windowHeight: input.scrollHeight }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`Quiz_Result_${quizData.title}.pdf`);
    });
  };

  return (
    <div className="min-h-screen bg-crayon-blue p-6 font-crayon flex flex-col items-center">
      
      <div className="flex gap-4 mb-6">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={downloadPDF}
          className="bg-crayon-green text-black font-black text-xl py-3 px-6 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-2"
        >
          <FaDownload /> Download PDF
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="bg-white text-black font-black text-xl py-3 px-6 rounded-2xl border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center gap-2"
        >
          <FaHome /> Go Home
        </motion.button>
      </div>

      <div 
        ref={pdfRef} 
        className="bg-white p-10 rounded-3xl border-8 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] max-w-3xl w-full"
      >
        <div className="text-center mb-8 border-b-4 border-black pb-6">
          <h1 className="text-5xl font-black text-crayon-red mb-2">{quizData.title}</h1>
          <p className="text-2xl font-bold text-gray-600 mb-4">{quizData.subject}</p>
          
          <div className="inline-block bg-crayon-yellow px-8 py-4 rounded-3xl border-4 border-black rotate-[-2deg]">
            <p className="text-xl font-bold">Your Score</p>
            <p className="text-6xl font-black text-black">
              {resultData.score} <span className="text-3xl">/ {resultData.totalQuestions}</span>
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-black mb-6 text-crayon-purple">Review Answers:</h2>
          {quizData.questions.map((q, index) => {
            const answerDetail = resultData.answers.find(a => a.questionIndex === index);
            const isCorrect = answerDetail.isCorrect;
            const selectedOpt = answerDetail.selectedOptionIndex;
            const correctOpt = answerDetail.correctOptionIndex;

            return (
              <div key={index} className={`mb-6 p-6 rounded-2xl border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                <h3 className="text-2xl font-black mb-4">
                  {index + 1}. {q.questionText}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.options.map((opt, oIndex) => {
                    let style = 'bg-white';
                    if (oIndex === correctOpt) style = 'bg-crayon-green border-green-700 text-black shadow-[Inner_0_0_10px_rgba(0,0,0,0.5)]';
                    else if (oIndex === selectedOpt && !isCorrect) style = 'bg-crayon-red border-red-700 text-white';
                    
                    return (
                      <div key={oIndex} className={`p-3 rounded-xl border-2 border-black font-bold text-lg flex items-center gap-2 ${style}`}>
                        {oIndex === correctOpt && <span>✅</span>}
                        {oIndex === selectedOpt && !isCorrect && <span>❌</span>}
                        {opt}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
