import Transition from './Transition'

export default class Grow extends Transition {
    getTransitionStyle(visible, timeout, phase) {
        return {
            opacity: visible ? 1 : 0.01,
            transform: phase === 'entered' ? 'none' : visible ? 'scale(1)' : 'scale(0.75, 0.5625)',
            transition: `opacity ${timeout}ms cubic-bezier(0.4, 0, 0.2, 1), transform ${timeout * 0.666}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        }
    }
}
