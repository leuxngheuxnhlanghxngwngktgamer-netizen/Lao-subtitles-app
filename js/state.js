/**
 * State Management
 * Centralized application state and state helpers
 */

export const initialState = {
  phase: "idle",       // idle | running | done | error
  videoName: null,
  wordCount: 3,
  logLines: [],
  progress: 0,
  outputUrl: null,
  outputSize: null,
  outputName: null,
  cueCount: 0,
  errorMsg: null,
  browserOk: !!(window.MediaRecorder && HTMLCanvasElement.prototype.captureStream),
};

export class StateManager {
  constructor(initialState) {
    this.state = { ...initialState };
    this.listeners = [];
  }

  getState() {
    return { ...this.state };
  }

  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.notifyListeners();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notifyListeners() {
    this.listeners.forEach(listener => listener(this.state));
  }

  reset() {
    this.setState({ ...initialState });
  }

  addLog(msg) {
    this.setState({
      logLines: [...this.state.logLines, msg]
    });
  }

  updateProgress(pct) {
    this.setState({
      progress: Math.max(0, Math.min(100, Math.round(pct)))
    });
  }

  setPhase(phase) {
    this.setState({ phase });
  }

  setError(errorMsg, phase = "error") {
    this.setState({ errorMsg, phase });
  }

  setOutput(outputUrl, outputSize, outputName, cueCount) {
    this.setState({ outputUrl, outputSize, outputName, cueCount });
  }
}

export default StateManager;
