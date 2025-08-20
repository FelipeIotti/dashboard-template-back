export interface AppErrorProps {
  status: number;
  message: string;
  validationErrors?: Record<string, string[]>;
  error?: unknown;
}

export class AppError {
  public status: number;
  public message: string;
  public validationErrors?: Record<string, string[]>;
  public error?: unknown;

  constructor(props: AppErrorProps, t?: (value: string) => string) {
    this.status = props.status;
    this.message = t ? t(props.message) : props.message;
    this.error = props.error;

    if (props.validationErrors) {
      this.validationErrors = Object.fromEntries(
        Object.entries(props?.validationErrors).map(([field, messages]) => [
          field,
          messages?.map((message) => (t ? t(message) : message)),
        ])
      );
    }
  }

  toJSON() {
    return {
      status: this.status,
      message: this.message,
      validationErrors: this.validationErrors,
      error: this.error,
    };
  }
}
