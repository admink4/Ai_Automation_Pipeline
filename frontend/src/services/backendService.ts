export type TurnResponse = {
  text: string;
  media?: {
    image_url?: string;
    audio_data?: string; // base64 string or url
  };
};

export class BackendClient {
  private ws: WebSocket | null = null;
  private onMessageCallback: ((data: TurnResponse) => void) | null = null;
  private onStatusCallback: ((status: string) => void) | null = null;

  connect(url: string = "ws://127.0.0.1:8000/ws") {
    if (this.ws) {
      this.ws.close();
    }
    this.ws = new WebSocket(url);

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "turn_response" && this.onMessageCallback) {
        this.onMessageCallback({
          text: data.text,
          media: data.media
        });
      } else if (data.type === "status" && this.onStatusCallback) {
        this.onStatusCallback(data.status);
      }
    };

    this.ws.onerror = (error) => {
      console.error("WebSocket Error: ", error);
    };
  }

  sendMessage(message: string, preferences?: any) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ message, preferences }));
    } else {
      console.warn("WebSocket not connected. Unable to send message.");
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  onTurnResponse(callback: (data: TurnResponse) => void) {
    this.onMessageCallback = callback;
  }

  onStatusChange(callback: (status: string) => void) {
    this.onStatusCallback = callback;
  }
}

export const backendClient = new BackendClient();
