import {Fragment} from 'react';

const TextLimiter = ({children, limits = 100}) => {
    return (
        <Fragment>
            {children.substring(0, limits)}{children.length > 100 && '...'}
        </Fragment>
    );
}
export default TextLimiter;