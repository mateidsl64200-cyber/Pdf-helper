import { useState } from 'react';
import { Upload, ArrowRight, Download, Image as ImageIcon, Zap } from 'lucide-react';
import { Layout } from '../../components/Layout';

export const PdfToImage = () => {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setError(null);
            setImageUrl(null);
        }
    };

    const handleConvert = async () => {
        if (!file) return;
        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('http://localhost:8000/tools/pdf-to-images', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error('Erreur lors de la conversion');

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            setImageUrl(url);
        } catch (err) {
            setError("Impossible de convertir le fichier.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="bg-gray-50 min-h-screen py-12">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-xl mb-4">
                            <ImageIcon className="w-8 h-8 text-blue-600" />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Convertir PDF en Image</h1>
                        <p className="text-gray-600">Transformez vos documents PDF en fichiers images JPG haute qualité.</p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                        {!imageUrl ? (
                            <div className="space-y-6">
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center hover:bg-gray-50 transition-colors">
                                    <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" id="pdf-upload" />
                                    <label htmlFor="pdf-upload" className="cursor-pointer block">
                                        <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                                        <span className="text-lg font-medium text-gray-900 block mb-2">Choisir un fichier PDF</span>
                                        <span className="text-sm text-gray-500">{file ? file.name : "Glissez ou cliquez pour parcourir"}</span>
                                    </label>
                                </div>

                                <button
                                    onClick={handleConvert}
                                    disabled={!file || loading}
                                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {loading ? <Zap className="animate-pulse" /> : <ArrowRight />}
                                    {loading ? 'Conversion...' : 'Convertir maintenant'}
                                </button>

                                {error && <p className="text-red-500 text-center bg-red-50 p-3 rounded-lg">{error}</p>}
                            </div>
                        ) : (
                            <div className="text-center space-y-6">
                                <div className="bg-gray-100 p-4 rounded-xl">
                                    <img src={imageUrl} alt="Converted" className="max-h-96 mx-auto rounded shadow-sm" />
                                </div>
                                <a
                                    href={imageUrl}
                                    download="converted_page.jpg"
                                    className="inline-flex items-center gap-2 bg-green-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200"
                                >
                                    <Download className="w-5 h-5" /> Télécharger l'image
                                </a>
                                <button onClick={() => { setFile(null); setImageUrl(null); }} className="block w-full text-gray-500 hover:text-gray-700 text-sm mt-4">
                                    Convertir un autre fichier
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
};
