import './About.css';
type AboutProps = {
    title: string
    desc: string
}
export function About(props: AboutProps) {
    return (
        <div className='aboutDiv'>
            <span>{props.title}</span>
            <p className='aboutDesc'>{props.desc}</p>
        </div>
    )
}