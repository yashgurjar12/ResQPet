
import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
 import './AdminHome.css'; // optional custom styling
// import '../../styles/adminTheme.css';

function AdminHome() {
    const [totalNgos, setTotalNgos] = useState(0);
    const [pendingNgos, setPendingNgos] = useState(0);
    useEffect(() => {
        // Total NGOs
        axios.get("http://localhost:3001/ngo/fetch?role=ngo").then(res => {
            setTotalNgos(res.data.ngo.length);
        });

        // Pending NGOs
        axios.get("http://localhost:3001/ngo/fetch?status=0").then(res => {
            setPendingNgos(res.data.ngo.length);
        });



    }, 1);
    return (
        <>


          
            <>
                <section className="admin-home section-padding bg-dark text-light min-vh-100">
                    <div className="container">
                        <div className="text-center mb-5">
                            <h2 className="text-accent fade-in-up" style={{color:" #3a5be7"}}>Welcome Admin</h2>
                            <p className="text-muted slide-in-left">Manage ResQPet platform from this dashboard</p>
                        </div>

                        {/* Stats Section */}
                        {/* <div className="row g-4 mb-5">
                            <div className="col-md-6 col-lg-4">
                                <div className="card-box text-center">
                                    <h4>Total NGOs</h4>
                                    <h2 className="text-accent">{totalNgos}</h2>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-4">
                                <div className="card-box text-center">
                                    <h4>Pending Approvals</h4>
                                    <h2 className="text-warning">{pendingNgos}</h2>
                                </div>
                            </div>
                        </div> */}
                        <div className="row g-4 mb-5 justify-content-center slide-in-left">
                            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
                                <div className="stat-card text-center">
                                    <h5 className="text-info">Total NGOs</h5>
                                    <h2 className="text-accent">{totalNgos}</h2>
                                </div>
                            </div>
                            <div className="col-10 col-sm-6 col-md-4 col-lg-3">
                                <div className="stat-card text-center">
                                    <h5 className="text-info">Pending Approvals</h5>
                                    <h2 className="text-warning">{pendingNgos}</h2>
                                </div>
                            </div>
                        </div>


                        {/* Navigation Links */}
                        <div className="row g-4 slide-in-left">
                            <div className="col-6 col-md-3">
                                <Link to="/managengo" className="text-decoration-none">
                                    <div className="nav-card bg-primary">
                                        <h5>Manage NGOs</h5>
                                    </div>
                                </Link>
                            </div>
                            <div className="col-6 col-md-3">
                                <Link to="/epadmin" className="text-decoration-none">
                                    <div className="nav-card bg-warning text-dark">
                                        <h5>Edit Profile</h5>
                                    </div>
                                </Link>
                            </div>
                            <div className="col-6 col-md-3">
                                <Link to="/cpadmin" className="text-decoration-none">
                                    <div className="nav-card bg-success">
                                        <h5>Change Password</h5>
                                    </div>
                                </Link>
                            </div>
                            <div className="col-6 col-md-3">
                                <Link to="/logout" className="text-decoration-none">
                                    <div className="nav-card bg-danger">
                                        <h5>Logout</h5>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </>

        </>
    );
}

export default AdminHome;

