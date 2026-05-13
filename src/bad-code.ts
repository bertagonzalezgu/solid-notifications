interface NotificationStrategy {
    send(message: string, recipient: string, config?: any): void;
}

class EmailNotification implements NotificationStrategy {
    send(message: string, recipient: string, config?: any) {
        console.log(`Email a ${recipient}: ${message}`);
        if (config?.subject) console.log(`Asunto: ${config.subject}`);
    }
}

class SMSNotification implements NotificationStrategy {
    send(message: string, recipient: string) {
        console.log(`SMS a ${recipient}: ${message}`);
    }
}

class PushNotification implements NotificationStrategy {
    send(message: string, recipient: string, config?: any) {
        console.log(`Push a ${recipient}: ${message}`);
        if (config?.deviceId) console.log(`Dispositivo: ${config.deviceId}`);
    }
}

class NotificationService {
    private strategies: Record<string, NotificationStrategy> = {
        email: new EmailNotification(),
        sms:   new SMSNotification(),
        push:  new PushNotification()
    };

    send(type: string, message: string, recipient: string, config?: any) {
        const strategy = this.strategies[type];
        
        if (strategy) {
            strategy.send(message, recipient, config);
        } else {
            console.log(`Tipus de notificació no suportat: ${type}`);
        }
    }
}


/* class NotificationService {
    send(type: string, message: string, recipient: string, config?: any): void {
        if (type === 'email') {
            console.log(`Sending email to ${recipient}: ${message}`);
            // Lògica complexa d'enviament d'email amb configuració
            if (config && config.subject) {
                console.log(`Subject: ${config.subject}`);
            }
        } else if (type === 'sms') {
            console.log(`Sending SMS to ${recipient}: ${message}`);
            // Lògica complexa d'enviament d'SMS
            if (config && config.fromNumber) {
                console.log(`From: ${config.fromNumber}`);
            }
        } else if (type === 'push') {
            console.log(`Sending Push Notification to ${recipient}: ${message}`);
            // Lògica complexa d'enviament de push notification
            if (config && config.deviceId) {
                console.log(`Device ID: ${config.deviceId}`);
            }
        } else {
            console.log(`Unsupported notification type: ${type}`);
        }
    }
} */

// Ús del codi
const service = new NotificationService();
service.send('email', 'Hola, això és un email!', 'user@example.com', { subject: 'Test' });
service.send('sms', 'Alerta! Nova promoció!', '123-456-7890');
service.send('push', 'Nou missatge!', 'device-xyz-123', { deviceId: 'device-xyz-123' });