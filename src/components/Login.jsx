export default function Login ({ newNumber }){


    
   
    return(
        <section>
            <h1>{newNumber}</h1>
            <h2>Login to your account:</h2>
            <form>
                <label>
                    Username: <input name="logUser"/>
                </label>
                <label>
                    Password: <input type="password" name= "logPass"/>
                </label>
                <button> Login </button>
            </form>
            
        </section>
    )
} 