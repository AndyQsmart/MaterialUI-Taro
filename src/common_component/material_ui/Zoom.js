import Transition from './Transition'

export default class Zoom extends Transition {
    getTransitionStyle(visible, timeout, phase) {
        return {
            transform: phase === 'entered' ? 'none' : visible ? 'scale(1)' : 'scale(0)',
            transition: `transform ${timeout}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        }
    }
}
