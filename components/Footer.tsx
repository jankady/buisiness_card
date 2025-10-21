import { SiTwitter, SiFacebook, SiInstagram, SiGithub, SiLinkedin } from 'react-icons/si';

export default  function Footer() {
    return (
        <footer>
            <div className="socials">
                <a href="https://twitter.com/kaduch_jan" aria-label="Twitter"><SiTwitter /></a>
                <a href="https://facebook.com/jan.kaduch.7" aria-label="Facebook"><SiFacebook /></a>
                <a href="https://instagram.com/kaduch_jan" aria-label="Instagram"><SiInstagram /></a>
                <a href="https://github.com/KaduchJan" aria-label="GitHub"><SiGithub /></a>
                <a href="https://linkedin.com/in/jan-kaduch-927b2523b" aria-label="LinkedIn"><SiLinkedin /></a>
            </div>
        </footer>
    );
}