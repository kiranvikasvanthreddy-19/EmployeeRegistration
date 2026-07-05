import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar(){

    return(

        <nav
            className="navbar navbar-expand-lg"
            style={{
                background:"linear-gradient(90deg,#2563eb,#1d4ed8)"
            }}
        >

            <div className="container">

                <span
                    className="navbar-brand text-white fw-bold fs-3"
                >

                    <i className="bi bi-people-fill me-2"></i>

                    Employee Management System

                </span>

            </div>

        </nav>

    )

}

export default Navbar;