import { Link } from 'react-router-dom';
import {
    FileImage,
    Files,
    Scissors,
    Minimize2,
    FileText,
    Image,
    Languages,
    Eraser
} from 'lucide-react';

const tools = [
    {
        category: "PDF & Documents",
        items: [
            { name: "PDF en Image", icon: <FileImage className="w-6 h-6 text-red-500" />, desc: "Convertir des pages PDF en JPG ou PNG.", link: "/tools/pdf-to-image" },
            { name: "Image en PDF", icon: <Image className="w-6 h-6 text-blue-500" />, desc: "Convertir JPG, PNG en document PDF.", link: "/tools/image-to-pdf" },
            { name: "Fusionner PDF", icon: <Files className="w-6 h-6 text-purple-500" />, desc: "Combiner plusieurs fichiers PDF en un seul.", link: "/tools/merge-pdf" },
            { name: "Diviser PDF", icon: <Scissors className="w-6 h-6 text-orange-500" />, desc: "Extraire des pages d'un fichier PDF.", link: "/tools/split-pdf" },
            { name: "Compresser PDF", icon: <Minimize2 className="w-6 h-6 text-green-500" />, desc: "Réduire la taille de vos fichiers PDF.", link: "/tools/compress-pdf" },
            { name: "PDF en Word", icon: <FileText className="w-6 h-6 text-blue-700" />, desc: "Convertir PDF en document éditable.", link: "/tools/pdf-to-word" },
        ]
    },
    {
        category: "Images",
        items: [
            { name: "Convertisseur Image", icon: <Image className="w-6 h-6 text-pink-500" />, desc: "JPG vers PNG, WEBP, etc.", link: "/tools/convert-image" },
            { name: "Redimensionner", icon: <Minimize2 className="w-6 h-6 text-teal-500" />, desc: "Changer la taille des images (px).", link: "/tools/resize-image" },
        ]
    },
    {
        category: "Texte & OCR",
        items: [
            { name: "OCR Multilingue", icon: <Languages className="w-6 h-6 text-indigo-500" />, desc: "Extraire le texte d'une image ou PDF.", link: "/tools/ocr" },
            { name: "Nettoyer Texte", icon: <Eraser className="w-6 h-6 text-yellow-500" />, desc: "Supprimer les sauts de ligne inutiles.", link: "/tools/clean-text" },
        ]
    }
];

export const Tools = () => {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Tous nos outils PDF & Image</h1>
                    <p className="text-lg text-gray-600">Des outils simples, gratuits et rapides pour gérer vos documents.</p>
                </div>

                <div className="space-y-12">
                    {tools.map((section, idx) => (
                        <div key={idx}>
                            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                                <span className="w-1 h-8 bg-blue-600 rounded-full inline-block"></span>
                                {section.category}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {section.items.map((tool, toolIdx) => (
                                    <Link
                                        to={tool.link}
                                        key={toolIdx}
                                        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="bg-gray-50 p-3 rounded-lg group-hover:bg-blue-50 transition-colors">
                                                {tool.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-1">{tool.name}</h3>
                                                <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
