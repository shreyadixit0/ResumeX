// import React, { useState } from "react";
// import { Document, Page, pdfjs } from "react-pdf";

// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

// export default function ResumePreview({ fileURL }) {
//   const [numPages, setNumPages] = useState(null);
//   const [scale, setScale] = useState(1.5);

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   const zoomIn = () => setScale((prev) => prev + 0.2);
//   const zoomOut = () => setScale((prev) => (prev > 0.6 ? prev - 0.2 : prev));

//   return (
//     <div className="flex flex-col h-full bg-gray-100 w-full">
//       {/* Zoom Controls */}
//       <div className="flex justify-center gap-4 py-4">
//         <button
//           onClick={zoomIn}
//           className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded shadow"
//         >
//           Zoom In
//         </button>
//         <button
//           onClick={zoomOut}
//           className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded shadow"
//         >
//           Zoom Out
//         </button>
//       </div>

//       {/* PDF Preview */}
//       <div className="flex-1 overflow-auto px-4 py-2">
//         <Document file={fileURL} onLoadSuccess={onDocumentLoadSuccess}>
//           {Array.from(new Array(numPages), (_, index) => (
//             <Page
//               key={`page_${index + 1}`}
//               pageNumber={index + 1}
//               scale={scale}
//               className="mx-auto mb-4 shadow-lg border"
//             />
//           ))}
//         </Document>
//       </div>
//     </div>
//   );
// }

// 

// import React, { useState } from 'react';
// import { Document, Page, pdfjs } from 'react-pdf';

// pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

// export default function ResumePreview({ file }) {
//   const [numPages, setNumPages] = useState(null);
//   const [scale, setScale] = useState(1.5);

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   if (!file) {
//     return <div className="text-red-600 text-center mt-10">No PDF file specified.</div>;
//   }

//   const fileURL = URL.createObjectURL(file);

//   return (
//     <div className="w-full h-screen flex flex-col bg-gray-100">
//       {/* Zoom Controls */}
//       <div className="flex justify-center gap-4 py-4 bg-white shadow z-10">
//         <button
//           onClick={() => setScale((prev) => prev + 0.2)}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
//         >
//           Zoom In
//         </button>
//         <button
//           onClick={() => setScale((prev) => (prev > 0.6 ? prev - 0.2 : prev))}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
//         >
//           Zoom Out
//         </button>
//       </div>

  
//       {/* PDF Scrollable Preview */}
//       <div className="flex-1 overflow-auto p-4">
//         <div className="max-w-4xl mx-auto bg-white shadow-md rounded-md p-4">
//           <Document file={fileURL} onLoadSuccess={onDocumentLoadSuccess}>
//             {Array.from(new Array(numPages), (_, index) => (
//               <Page
//                 key={`page_${index + 1}`}
//                 pageNumber={index + 1}
//                 scale={scale}
//                 className="mb-6"
//               />
//             ))}
//           </Document>
//         </div>
//       </div>
//     </div>
//   );
// }



