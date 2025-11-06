import { useState } from "react";
import Login from "./Login";

export default function Register() {










    return (
        <>
        <Login newNumber={newNumber}/>
            <section>
                <h1>{newNumber}</h1>
                <button onClick={addOne}>Add one </button>
                <h2>Register for your account:</h2>
                <form>
                    <label>
                        Create Username: <input name="regUser" />
                    </label>
                    <label>
                        Email: <input name="regEmail" />
                    </label>
                    <label>
                        Create Password: <input name="regPass" />
                    </label>
                    <button> Register </button>
                </form>

            </section>
        </>
    )
}