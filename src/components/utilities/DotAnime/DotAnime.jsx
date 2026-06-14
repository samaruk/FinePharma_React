import  {Fragment, useEffect, useState} from 'react';

const DotAnime = ({children, text, loadingText, when}) => {
    const [dots, setDots] = useState(['.', '.', '.']);

    useEffect(()=> {
        setInterval(()=> {
            if(dots.length > 0){
                setDots([]);
            } else {
                setDots(prevState => prevState.concat(['.']));
            }
        }, 250);
    })

    return (
        <Fragment>
            {!when && (children ?? text)}
            {when && `${loadingText}${dots.join('')}`}
        </Fragment>
    )
}

export default DotAnime