import Base from '@smoxy-io/react-components/components/base';
import EnvState from '@smoxy-io/react-components/providers/env';
import {isEqual, merge} from 'lodash';
import {GoogleAnalytics as GAnalytics} from 'nextjs-google-analytics';

const EnvGAId = 'GA_ID';

class GoogleAnalytics extends Base {
    constructor(props) {
        super(props);

        this.state = {
            gaId: this.getGAId()
        }
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        let delta = null;

        if (!isEqual(prevProps.data.env, this.props.data.env)) {
            const newGAId = this.getGAId();

            if (newGAId !== this.state.gaId) {
                delta = merge({}, delta, {gaId: newGAId});
            }
        }

        if (delta) {
            this.mergeState(delta);
        }
    }

    getGAId() {
        return this.props && this.props.data && this.props.data.env && this.props.data.env[EnvGAId];
    }

    render() {
        const gaId = this.state.gaId;

        if (!gaId) {
            return (<></>);
        }

        return (
            <GAnalytics gaMeasurementId={gaId} trackPageViews />
        );
    }
}

export default function (props) {
    const [env, setEnv] = EnvState.useContext();

    return (<GoogleAnalytics data={{env, setEnv}} {...props} />);
}
