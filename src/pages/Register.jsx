import React from 'react';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <main>
      <section className="account-sign">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-12">
              <div className="account-sign-up">
                <h5 className="text-center">Sign up</h5>
                <form action="#" onSubmit={(e) => e.preventDefault()}>
                  <div className="form__div">
                    <input type="text" className="form__input" placeholder=" " />
                    <label htmlFor="" className="form__label">Full Name</label>
                  </div>
                  <div className="form__div">
                    <input type="email" className="form__input" placeholder=" " />
                    <label htmlFor="" className="form__label">Email</label>
                  </div>
                  <div className="form__div">
                    <input type="password" name="password" className="form__input" placeholder=" " />
                    <label htmlFor="" className="form__label">Password</label>
                  </div>
                  <div className="form__div mb-0">
                    <input type="password" name="repeat-password" className="form__input" placeholder=" " />
                    <label htmlFor="" className="form__label">Repeat Password</label>
                  </div>
                  <div className="password-info-show">
                    <input type="checkbox" id="showpassagain" className="mb-0" />
                    <label htmlFor="showpassagain" className="mb-0">Show Password</label>
                  </div>
                  <button type="submit" className="btn bg-primary">Sign Up</button>
                </form>
                <div className="account-footer text-center mt-3">
                  <p>Already have an account? <Link to="/login">Login</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Register;

