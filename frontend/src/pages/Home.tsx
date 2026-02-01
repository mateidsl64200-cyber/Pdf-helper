import { useState } from 'react';
import { Upload, ArrowRight, Zap, Shield, FileCheck, Mail, Phone, List } from 'lucide-react';
import { cn } from '../lib/utils';

// Types
interface ExtractedData {
    invoice_number: string | null;
    dates_found: string[];
    total_amount: number | null;
    generic_data: Record<string, string>;
    emails: string[];
    phones: string[];
}

// Subcomponents
const ResultCard = ({ label, value, color, fullWidth }: { label: string, value: string, color: 'blue' | 'green' | 'purple', fullWidth?: boolean }) => {
    const colors = {
        blue: "bg-blue-50 text-blue-700 border-blue-100",
        green: "bg-green-50 text-green-700 border-green-100",
        purple: "bg-purple-50 text-purple-700 border-purple-100"
    };

    return (
        <div className={cn("p-4 rounded-xl border flex flex-col justify-center items-center text-center", colors[color], fullWidth && "w-full")}>
            <span className="text-xs uppercase tracking-wider font-semibold opacity-70 mb-1">{label}</span>
            <span className="text-xl font-bold">{value}</span>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="bg-gray-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
);

const FileTextIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>
);

export const Home = () => {
    const [file, setFile] = useState<File | null>(null);
    const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        setError(null);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            if (e.dataTransfer.files[0].type === "application/pdf") {
                setFile(e.dataTransfer.files[0]);
            } else {
                setError("Seuls les fichiers PDF sont acceptés.");
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
            setError(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        setExtractedData(null);
        setError(null);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);

            const response = await fetch('http://localhost:8000/upload', {
                method: 'POST',
                body: formData,
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Erreur serveur (${response.status}): ${errorText || 'Inconnue'}`);
            }

            const data = await response.json();
            if (!data.data) throw new Error("Format de réponse invalide (manque data.data)");
            setExtractedData(data.data);
        } catch (err: any) {
            console.error('Error:', err);
            if (err.name === 'AbortError') setError("Le serveur met trop de temps à répondre.");
            else setError(err.message || "Erreur lors de la conversion.");
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        if (!extractedData) return;
        try {
            const response = await fetch('http://localhost:8000/export', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(extractedData),
            });
            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = "facture_export.xlsx";
                document.body.appendChild(a);
                a.click();
                a.remove();
            }
        } catch (error) {
            console.error('Export failed:', error);
        }
    };

    return (
        <>
            <div className="relative overflow-hidden bg-white pt-16 pb-32">
                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -ml-[50rem] w-[163.125rem] sm:-ml-[80rem] -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
                    <div className="aspect-[1097/845] w-[68.5625rem] bg-gradient-to-tr from-[#ff4694] to-[#776fff] opacity-20" style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}></div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium mb-8 animate-fade-in-up">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Nouveau : Moteur d'extraction IA Universel
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 max-w-4xl mx-auto leading-tight">
                        Vos documents PDF convertis en <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">données claires</span>.
                    </h1>

                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Factures, contrats, conventions... FactoConvert extrait tout ce qui compte : dates, montants, emails, numéros.
                    </p>
                </div>

                {/* CONVERSION CARD */}
                <div className="max-w-xl mx-auto px-4 relative z-20">
                    <div className={cn(
                        "bg-white rounded-2xl shadow-2xl p-8 border-2 transition-all duration-300",
                        dragActive ? "border-blue-500 ring-4 ring-blue-100 scale-[1.02]" : "border-transparent"
                    )}>
                        {!file ? (
                            <div
                                onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
                                className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center hover:bg-gray-50 transition-colors cursor-pointer group"
                            >
                                <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" id="upload-input" />
                                <label htmlFor="upload-input" className="cursor-pointer">
                                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <Upload className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <p className="text-lg font-semibold text-gray-900 mb-1">Glissez votre document ici</p>
                                    <p className="text-sm text-gray-500">ou cliquez pour parcourir (PDF)</p>
                                </label>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                                    <div className="bg-white p-2 rounded-lg shadow-sm">
                                        <FileTextIcon className="h-8 w-8 text-red-500" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                        <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(0)} KB</p>
                                    </div>
                                    <button onClick={() => { setFile(null); setExtractedData(null); setError(null); }} className="text-gray-400 hover:text-red-500 transition-colors">
                                        <ArrowRight className="h-5 w-5 rotate-180" />
                                    </button>
                                </div>

                                {error && (
                                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                                        <Shield className="h-4 w-4" />
                                        {error}
                                    </div>
                                )}

                                {!extractedData ? (
                                    <button
                                        onClick={handleUpload}
                                        disabled={loading}
                                        className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <Zap className="h-5 w-5 animate-pulse" />
                                                Analyse en cours...
                                            </>
                                        ) : (
                                            <>
                                                Lancer la conversion Universelle
                                                <ArrowRight className="h-5 w-5" />
                                            </>
                                        )}
                                    </button>
                                ) : (
                                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="grid grid-cols-2 gap-4 mb-6">
                                            <ResultCard label="Montant Total" value={extractedData.total_amount ? `${extractedData.total_amount} €` : "N/D"} color="blue" />
                                            <ResultCard label="Date" value={extractedData.dates_found[0] || "N/D"} color="green" />
                                        </div>
                                        <div className="mb-6">
                                            <ResultCard label="Numéro Document" value={extractedData.invoice_number || "N/D"} color="purple" fullWidth />
                                        </div>

                                        {(Object.keys(extractedData.generic_data).length > 0 || extractedData.emails.length > 0 || extractedData.phones.length > 0) && (
                                            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-6">
                                                <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                                    <List className="h-4 w-4" /> Autres Données Détectées
                                                </h3>
                                                <div className="space-y-2 text-sm">
                                                    {extractedData.emails.map((email, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-gray-600">
                                                            <Mail className="h-3 w-3 text-blue-500" /> {email}
                                                        </div>
                                                    ))}
                                                    {extractedData.phones.map((phone, i) => (
                                                        <div key={i} className="flex items-center gap-2 text-gray-600">
                                                            <Phone className="h-3 w-3 text-green-500" /> {phone}
                                                        </div>
                                                    ))}
                                                    {Object.entries(extractedData.generic_data).slice(0, 8).map(([key, val], i) => (
                                                        <div key={i} className="flex justify-between border-b border-gray-200 pb-1 last:border-0 last:pb-0">
                                                            <span className="text-gray-500 font-medium">{key}:</span>
                                                            <span className="text-gray-900 truncate max-w-[150px]" title={val}>{val}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        <button
                                            onClick={handleExport}
                                            className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200 flex items-center justify-center gap-2"
                                        >
                                            <FileCheck className="h-5 w-5" />
                                            Télécharger Excel Complet
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                        <p className="text-center text-xs text-gray-400 mt-6 flex items-center justify-center gap-1">
                            <Shield className="h-3 w-3" />
                            Vos fichiers sont supprimés automatiquement après traitement.
                        </p>
                    </div>
                </div>
            </div>

            {/* FEATURES GRID */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Pourquoi les artisans nous adorent ?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Conçu spécifiquement pour simplifier la paperasse administrative sans fonctionnalités inutiles.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        <FeatureCard
                            icon={<Zap className="h-6 w-6 text-yellow-500" />}
                            title="Ultra Rapide"
                            desc="Plus besoin de retaper vos factures ligne par ligne. C'est fait en 3 secondes."
                        />
                        <FeatureCard
                            icon={<FileCheck className="h-6 w-6 text-green-500" />}
                            title="Format Comptable"
                            desc="Exports Excel parfaitement formatés pour votre logiciel de compta ou votre expert."
                        />
                        <FeatureCard
                            icon={<Shield className="h-6 w-6 text-blue-500" />}
                            title="100% Sécurisé"
                            desc="Nous ne stockons rien. Vos données financières restent confidentielles."
                        />
                    </div>
                </div>
            </section>
        </>
    );
};
