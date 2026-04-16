//conversationId->lastResponseId
const conversations = new Map<string, string>(); //in a real app we should store these values in a database
//we dont want to expose implementation details
//we wont do export conversations

export const conversationRepository = {
   getLastResponseId(conversationId: string) {
      return conversations.get(conversationId);
   },

   setLastResponseId(conversationId: string, responseId: string) {
      conversations.set(conversationId, responseId);
   },
};
