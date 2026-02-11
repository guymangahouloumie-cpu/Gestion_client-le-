import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ClientList = () => {
    const [clients, setClients] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await axios.get('http://localhost:3000/clients');
            setClients(response.data);
        } 
        catch (err) {
            setError('Failed to fetch clients. Please try again.');
            console.error(err);
        }
    };

    const deleteClient = async (id) => {
        if (window.confirm('Are you sure you want to delete this client?')) {
            try {
                await axios.delete(`http://localhost:3000/clients/${id}`);
                fetchClients();
            } catch (err) {
                setError('Failed to delete client.');
                console.error(err);
            }
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="client-list-container">
            <div className="list-header">
                <div>
                    <h2>Liste des Clients</h2>
                    <p className="subtitle">Gérez tous vos clients en un seul endroit</p>
                </div>
                <Link to="/ajouter/" className="btn btn-success">
                    <span className="btn-icon">+</span> Ajouter un client
                </Link>
            </div>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-wrapper">
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Email</th>
                        <th>Téléphone</th>
                        <th>Sexe</th>
                        <th>Service</th>
                        <th>Profession</th>
                        <th>Date d'inscription</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {clients.map(client => (
                        <tr key={client.id}>
                            <td>{client.name}</td>
                            <td>{client.email}</td>
                            <td>{client.phone}</td>
                            <td>{client.sex}</td>
                            <td>{client.service}</td>
                            <td>{client.profession}</td>
                            <td>{formatDate(client.registrationDate)}</td>
                            <td>
                                <Link to={`/modifier/${client.id}`} className="btn btn-sm btn-primary me-2">Modifier</Link>
                                <button onClick={() => deleteClient(client.id)} className="btn btn-sm btn-danger">Supprimer</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
};

export default ClientList;