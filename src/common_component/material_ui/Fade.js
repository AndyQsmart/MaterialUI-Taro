import Transition from './Transition'

export default class Fade extends Transition {
    getTransitionStyle(visible, timeout) {
        return {
            opacity: visible ? 1 : 0.01,
            transition: `opacity ${timeout}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        }
    }
}
