import Path from "../components/Path/Path";
import InfoGrid from "../components/Order/InfoGrid/InfoGrid";
import Form from "../components/Order/Form/Form";
import Page from "../Page/Page";

const PATH = {
    title: 'Order Us',
    address: 'Home > Order Us'
}

const Order = () => {
    return (
        <Page>
            <Path path={PATH}></Path>
            <div className='container info'>
                <InfoGrid></InfoGrid>
                <Form></Form>
            </div>
        </Page>
    )
}

export default Order;