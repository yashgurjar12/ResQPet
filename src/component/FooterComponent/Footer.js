import './Footer.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    const [FooterContent, setFooter] = useState();
    useEffect(() => {
        setInterval(() => {
            //for user
            if (localStorage.getItem('role') == "ngo") {
                setFooter(
                    <>
                        <footer className="site-footer">


                            <div className="site-footer-bottom">
                                <div className="container">
                                    <div className="row">

                                        <div className="col-lg-6 col-md-7 col-12">
                                            <p className="copyright-text mb-0">Copyright © 2036 <a href="#">Kind Heart</a> Charity Org.
                                                Design: <a href="https://templatemo.com" target="_blank">TemplateMo</a></p>
                                        </div>

                                        <div className="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
                                            <ul className="social-icon">
                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-twitter"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-facebook"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://www.instagram.com/direct/t/105030414426119/" className="social-icon-link bi-instagram"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-linkedin"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://youtube.com/templatemo" className="social-icon-link bi-youtube"></a>
                                                </li>
                                            </ul>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </footer>

                    </>
                )
            }

            //for admin

            else if (localStorage.getItem('role') == "admin") {
                setFooter(
                    <>
                        <footer className="site-footer">


                            <div className="site-footer-bottom">
                                <div className="container">
                                    <div className="row">

                                        <div className="col-lg-6 col-md-7 col-12">
                                            <p className="copyright-text mb-0">Copyright © 2036 <a href="#">Kind Heart</a> Charity Org.
                                                Design: <a href="https://templatemo.com" target="_blank">TemplateMo</a></p>
                                        </div>

                                        <div className="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
                                            <ul className="social-icon">
                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-twitter"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-facebook"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://www.instagram.com/direct/t/105030414426119/" className="social-icon-link bi-instagram"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-linkedin"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://youtube.com/templatemo" className="social-icon-link bi-youtube"></a>
                                                </li>
                                            </ul>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </footer>

                    </>
                )
            }

            //for visitor
            else {
                setFooter(
                    <>
                        <footer className="site-footer">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-3 col-12 mb-4">
                                        <img src="./assests/images/logo.jpg" className="logo img-fluid" alt="" />
                                    </div>

                                    <div className="col-lg-4 col-md-6 col-12 mb-4">
                                        <h5 className="site-footer-title mb-3" style={{color:'white'}}>Quick Links</h5>

                                        {/* <ul className="footer-menu">
                               
                                <li className="footer-menu-item"><a className="footer-menu-link"> <Link to="/login">Login</Link></a></li>

                                <li className="footer-menu-item"><a  className="footer-menu-link"><Link to="/register">Register</Link></a></li>

                                <li className="footer-menu-item"><a  className="footer-menu-link"><Link to="/rescue">Report Animal </Link></a></li>

                                <li className="footer-menu-item"><a  className="footer-menu-link"><Link to="/register">Partner with us</Link></a></li>
                            </ul> 
                                        */}
                                        <ul className="footer-menu">
                                            <li className="footer-menu-item">
                                                <Link to="/login" className="footer-menu-link">Login</Link>
                                            </li>
                                            <li className="footer-menu-item">
                                                <Link to="/register" className="footer-menu-link">Register</Link>
                                            </li>
                                            <li className="footer-menu-item">
                                                <Link to="/rescue" className="footer-menu-link">Report Animal</Link>
                                            </li>
                                            <li className="footer-menu-item">
                                                <Link to="/register" className="footer-menu-link">Partner with us</Link>
                                            </li>
                                        </ul>


                                    </div>

                                    <div className="col-lg-4 col-md-6 col-12 mx-auto">
                                        <h5 className="site-footer-title mb-3"  style={{color:'white'}}>Contact Infomation</h5>

                                        <p className="text-white d-flex mb-2">
                                            <i className="bi-telephone me-2"></i>

                                            <a href="tel: 120-240-9600" className="site-footer-link">
                                                120-240-9600
                                            </a>
                                        </p>

                                        <p className="text-white d-flex">
                                            <i className="bi-envelope me-2"></i>

                                            <a href="https://mail.google.com/mail/u/0/#inbox?compose=DmwnWtMlQpNjhfrKvtRWXqSxljLbpNLbXxtXtMzNMMZbsGHbpNWCWcRmxgWHCVdTdTfFcmCvghmb" className="site-footer-link">
                                                gurjaryash2004@gmail.com
                                            </a>
                                        </p>

                                        <p className="text-white d-flex">
                                            <i className="bi-geo-alt me-2"></i>
                                            ips academy
                                        </p>

                                        <a href="https://www.google.com/maps/place/IPS+Academy+Gate+No.+02/@22.6558998,75.820721,17z/data=!3m1!4b1!4m6!3m5!1s0x3962fd9732905ba3:0xb086d4368f83ed6e!8m2!3d22.6558998!4d75.8232959!16s%2Fg%2F11r3s2rns1?entry=ttu&g_ep=EgoyMDI1MDYwNC4wIKXMDSoASAFQAw%3D%3D" className="custom-btn btn mt-3">Get Direction</a>
                                    </div>
                                </div>
                            </div>

                            <div className="site-footer-bottom">
                                <div className="container">
                                    <div className="row">

                                        <div className="col-lg-6 col-md-7 col-12">
                                            <p className="copyright-text mb-0">Copyright © 2036 <a href="#">Kind Heart</a> Charity Org.
                                                Design: <a href="https://templatemo.com" target="_blank">TemplateMo</a></p>
                                        </div>

                                        <div className="col-lg-6 col-md-5 col-12 d-flex justify-content-center align-items-center mx-auto">
                                            <ul className="social-icon">
                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-twitter"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-facebook"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://www.instagram.com/direct/t/105030414426119/" className="social-icon-link bi-instagram"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="#" className="social-icon-link bi-linkedin"></a>
                                                </li>

                                                <li className="social-icon-item">
                                                    <a href="https://youtube.com/templatemo" className="social-icon-link bi-youtube"></a>
                                                </li>
                                            </ul>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </footer>
                    </>
                )
            }
        });
    }, 1)


    return (
        <>
            {
                FooterContent
            }

        </>
    );
}
export default Footer;