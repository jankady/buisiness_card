export default function Info() {
    return (
        <main>
            <div className="photo">
                <img src="./images/Main_picture.png" alt="picture of Jan"/>

            </div>
            <div className="name">
                <h1>Jan Kaduch</h1>
                <p>(Future) Fullstack Developer</p>
                <p className="sharelink"><a href="https://kaduchjan.site">kaduchjan.site</a></p>

            </div>
            <div className="email_button">
                <button className="button"><span className="material-symbols-outlined">mail</span><span>Email</span></button>

            </div>
        </main>
    )
}