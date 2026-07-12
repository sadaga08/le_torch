import React, { useState } from 'react';
import { useNavigate , Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { connexion } from '../api/articles';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [erreur, setErreur] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErreur('');
        setLoading(true);

        try {
            const data = await connexion(email, password);
            console.log('data complet →', data);
            console.log('role →', data.role);
            console.log('token →', data.token);
            if (data.role === 'admin') {
                window.location.replace('http://localhost:5000/dashboard');
            } else {
                navigate('/');
            }

        } catch (err) {
            console.error('Erreur connexion :', err);
            setErreur("Email ou mot de passe incorrect");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="w-full h-full flex flex-col items-center justify-center mt-12 gap-3 px-4">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className='order-1 md:order-2 md:text-center font-extrabold text-4xl sm:text-2xl text-blue-900'>
                        Veuillez vous connecter et Rejoignez notre journal universitaire
                    </h2>
                </motion.div>

                <motion.div
                    className="flex flex-col items-center justify-center gap-2 p-3 md:p-4 px-5 py-6 md:px-12 md:py-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className='w-full max-w-md'>
                        <div className='border-2 border-emerald-300 p-12 rounded-3xl shadow-lg bg-black'>
                            <input
                                type="email"
                                placeholder='Email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className='w-full p-4 rounded-xl border-2 text-white border-slate-300 focus:border-teal-400 focus:outline-none transition duration-300 mb-4'
                            />

                            {/* Champ mot de passe avec icône afficher/masquer */}
                            <div className='relative mb-4'>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder='Mot de passe'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className='w-full p-4 pr-12 rounded-xl border-2 text-white border-slate-300 focus:border-teal-400 focus:outline-none transition duration-300'
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    className='absolute top-1/2 right-4 -translate-y-1/2 text-slate-300 hover:text-teal-400 transition-colors duration-200'
                                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                                    tabIndex={-1}
                                >
                                    {showPassword ? <FiEyeOff size={22} /> : <FiEye size={22} />}
                                </button>
                            </div>

                            {erreur && (
                                <p className='text-red-400 text-sm text-center mb-4'>{erreur}</p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className='w-full flex items-center justify-center gap-3 border-2 border-slate-100 bg-black text-white lg:text-2xl rounded-2xl md:rounded-xl shadow shadow-slate-400 p-4 md:p-7 hover:bg-gray-900 transition-all duration-300 disabled:opacity-50'
                            >
                                {loading ? "Connexion..." : "Se connecter"}
                            </button>

                        </div>
                    </form>
                </motion.div>
                  <div className="flex">
                                    <Link to="/Authentification/signup">
                                        si vous avez pas de compte, vous pouvez vous <span className="text-blue-800 hover:text-green-300">inscrire ici</span>
                                    </Link>
                                </div>
            </div>
        </>
    );
};

export default Login;