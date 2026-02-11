import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useParams} from 'react-router-dom'
import axios from '../api/axios'




const Formulaire = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [client, setClient] = useState({
        name: '',
        email: '',
        phone: '',
        sex: '',
        service: '',
        profession: '',
        address: ''
    });
    const [errors, setErrors] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (id) {
            fetchClient();
        }
    }, [id]);

    const fetchClient = async () => {
        try {
            const response = await axios.get(`/clients/${id}`);
            setClient(response.data);
        } catch (error) {
            console.error("Error fetching client:", error);
            setErrors('Erreur lors du chargement du client');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setClient(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors(null);

        try {
            const clientData = {
                name: client.name,
                email: client.email,
                phone: client.phone,
                sex: client.sex,
                service: client.service,
                profession: client.profession,
                address: client.address
            };

            if (id) {
                // Modification
                await axios.put(`/clients/${id}`, clientData);
            } else {
                // Création
                const newClient = {
                    ...clientData,
                    registrationDate: new Date().toISOString()
                };
                await axios.post('/clients', newClient);
            }
            navigate('/');
        } catch (error) {
            console.error("Error saving client:", error);
            setErrors(error.response?.data?.message || 'Erreur lors de l\'enregistrement du client');
        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="form-container">
            <div className="card">
                <div className="card-header">
                    <h2>{id ? 'Modifier le client' : 'Ajouter un nouveau client'}</h2>
                </div>
                <div className="card-body">
                    {errors && <div className="alert alert-danger">{errors}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Nom:</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name"
                                    placeholder='Nom du client' 
                                    value={client.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email:</label>
                                <input 
                                    type="email" 
                                    id="email"
                                    name="email"
                                    placeholder='Email' 
                                    value={client.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="phone">Téléphone:</label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    name="phone"
                                    placeholder='Téléphone' 
                                    value={client.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="sex">Sexe:</label>
                                <select 
                                    id="sex"
                                    name="sex"
                                    value={client.sex}
                                    onChange={handleChange}
                                >
                                    <option value="">-- Sélectionner --</option>
                                    <option value="M">Homme</option>
                                    <option value="F">Femme</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="service">Service Demandé:</label>
                                <input 
                                    type="text" 
                                    id="service"
                                    name="service"
                                    placeholder='Service' 
                                    value={client.service}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="profession">Profession:</label>
                                <input 
                                    type="text" 
                                    id="profession"
                                    name="profession"
                                    placeholder='Profession' 
                                    value={client.profession}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="address">Adresse:</label>
                            <input 
                                type="text" 
                                id="address"
                                name="address"
                                placeholder='Adresse' 
                                value={client.address}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary" onClick={() => navigate('/')} disabled={loading}>
                                {loading ? 'Enregistrement...' : 'Enregistrer'}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')} disabled={loading}>
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}


export default Formulaire