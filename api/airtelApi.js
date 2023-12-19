import axios from 'axios';

import getAppConfig from '../config/appconfig';

export const initiateCalls = async (phone, teleCallerPhone) => {
  const body = {
    callFlowId:
      'TUMspyjWoYb+Ul8vp2khpgWZix3lECvaXcJtTQ78KKKZN4j7W01VWua1fPALN5EvCk+mSjEKZlJo+KyVh/69pLhbPzE8URtrNUNJcPqrnjw=',
    customerId: 'Varini_Info_System',
    callType: 'OUTBOUND',

    callFlowConfiguration: {
      initiateCall_1: {
        // callerId: '7566378836',
        mergingStrategy: 'SEQUENTIAL',
        callBackURLs: [
          {
            eventType: 'CDR',
            notifyURL: 'https://myleadskey.com/api/v1/get_cdr',
            method: 'POST',
          },
          {
            eventType: 'ALL',
            notifyURL: 'https://myleadskey.com/api/v1/get_cdr',
            method: 'POST',
          },
        ],
        participants: [
          {
            participantAddress: phone,
            // callerId: '7566378836',
            participantName: 'A',
            maxRetries: 1,
            maxTime: 0,
          },
        ],
      },
      addParticipant_1: {
        mergingStrategy: 'SEQUENTIAL',
        maxTime: 0,
        participants: [
          {
            participantAddress: teleCallerPhone,
            // callerId: '9849549901',
            participantName: 'B',
            maxRetries: 1,
            maxTime: 0,
          },
        ],
      },
      record: {
        enabled: true,
      },
    },
  };
  const result = await axios.post(
    `https://openapi.airtel.in/gateway/airtel-xchange/v2/execute/workflow`,
    body,
    {
      headers: {
        Authorization: `Basic c21hcnRlcmJpejotaDcySj92MnZUWEsyV1J4`,
        'Content-Type': 'application/json',
      },
    },
  );
  console.log(result);
  return result;
};
