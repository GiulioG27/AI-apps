import { reviewRepository } from '../repositories/review.repository';
import { llmClient } from '../llm/client';
//import template from '../prompts/summarize-reviews.txt';

export const reviewService = {
   async summarizeReviews(productId: number): Promise<String> {
      const existingSummary =
         await reviewRepository.getReviewSummary(productId);
      if (existingSummary) {
         return existingSummary;
      }
      //Get the last 10 reviews (arbitrary value, we dont wanna get alll the reviews cause they gonna add up and its gonna increase our context window and
      //probably user is more interested in more recent reviews )
      const reviews = await reviewRepository.getReviews(productId, 10);

      const joinedReviews = reviews.map((r) => r.content).join('\n\n');
      //const prompt = template.replace('{{reviews}}', joinedReviews);

      //Send the reviews to a LLM
      /*const { text: summary } = await llmClient.generateText({
         model: 'gpt-4o-mini',
         prompt,
         temperature: 0.2,
         maxTokens: 500,
      });*/
      const summary = await llmClient.summarizeReviews(joinedReviews);

      await reviewRepository.storeReviewSummary(productId, summary);
      return summary;
   },
};
