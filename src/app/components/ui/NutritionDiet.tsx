import { useState } from 'react';
import { Apple, Lightbulb } from 'lucide-react';

interface NutritionDietProps {
  isDark?: boolean;
}

export function NutritionDiet({ isDark = false }: NutritionDietProps) {
  const [ironIntake, setIronIntake] = useState<string>('sometimes');
  const [proteinIntake, setProteinIntake] = useState<string>('moderate');
  const [greenVegetables, setGreenVegetables] = useState<string>('sometimes');
  const [fruits, setFruits] = useState<string>('sometimes');

  const calculateNutritionScore = () => {
    let score = 0;
    if (ironIntake === 'daily') score += 30;
    else if (ironIntake === 'often') score += 20;
    else if (ironIntake === 'sometimes') score += 10;

    if (proteinIntake === 'adequate') score += 25;
    else if (proteinIntake === 'moderate') score += 15;
    else score += 5;

    if (greenVegetables === 'daily') score += 25;
    else if (greenVegetables === 'often') score += 15;
    else if (greenVegetables === 'sometimes') score += 5;

    if (fruits === 'daily') score += 20;
    else if (fruits === 'often') score += 12;
    else if (fruits === 'sometimes') score += 5;

    return score;
  };

  const nutritionScore = calculateNutritionScore();

  const getMissingNutrients = () => {
    const missing = [];
    if (ironIntake !== 'daily' && ironIntake !== 'often') missing.push('Iron');
    if (greenVegetables !== 'daily') missing.push('Folate');
    if (proteinIntake === 'low') missing.push('Protein');
    return missing;
  };

  const getRecommendations = () => {
    const recommendations = [];
    if (ironIntake !== 'daily') recommendations.push('Include iron-rich foods: spinach, jaggery, dates, ragi');
    if (greenVegetables !== 'daily') recommendations.push('Add leafy greens: palak, methi, amaranth');
    if (proteinIntake !== 'adequate') recommendations.push('Increase protein: dal, eggs, paneer, nuts');
    if (fruits !== 'daily') recommendations.push('Eat vitamin C rich fruits: orange, guava, amla (helps iron absorption)');
    return recommendations;
  };

  const missingNutrients = getMissingNutrients();
  const selectClass = `w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
    isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
  }`;

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Apple className="w-6 h-6 text-orange-500" />
        <h2 className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Nutrition & Diet Section</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Iron-rich Food Intake</label>
          <select value={ironIntake} onChange={(e) => setIronIntake(e.target.value)} className={selectClass}>
            <option value="daily">Daily</option>
            <option value="often">4-5 times/week</option>
            <option value="sometimes">2-3 times/week</option>
            <option value="rarely">Rarely</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Protein Intake</label>
          <select value={proteinIntake} onChange={(e) => setProteinIntake(e.target.value)} className={selectClass}>
            <option value="adequate">Adequate (daily dal/eggs/paneer)</option>
            <option value="moderate">Moderate</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Green Vegetables</label>
          <select value={greenVegetables} onChange={(e) => setGreenVegetables(e.target.value)} className={selectClass}>
            <option value="daily">Daily</option>
            <option value="often">4-5 times/week</option>
            <option value="sometimes">2-3 times/week</option>
            <option value="rarely">Rarely</option>
          </select>
        </div>

        <div>
          <label className={`block mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Fruits Intake</label>
          <select value={fruits} onChange={(e) => setFruits(e.target.value)} className={selectClass}>
            <option value="daily">Daily</option>
            <option value="often">4-5 times/week</option>
            <option value="sometimes">2-3 times/week</option>
            <option value="rarely">Rarely</option>
          </select>
        </div>
      </div>

      <div className={`border rounded-lg p-4 mb-4 ${
        isDark ? 'bg-orange-900/30 border-orange-500/30' : 'bg-orange-50 border-orange-200'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <span className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Weekly Nutrition Score</span>
          <span className={`text-2xl ${isDark ? 'text-white' : 'text-orange-800'}`}>{nutritionScore}/100</span>
        </div>
        <div className={`w-full rounded-full h-3 ${isDark ? 'bg-gray-600' : 'bg-gray-200'}`}>
          <div
            className={`h-3 rounded-full ${
              nutritionScore >= 70 ? 'bg-green-500' : nutritionScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${nutritionScore}%` }}
          ></div>
        </div>
      </div>

      {missingNutrients.length > 0 && (
        <div className={`border rounded-lg p-4 mb-4 ${
          isDark ? 'bg-red-900/30 border-red-500/50' : 'bg-red-50 border-red-300'
        }`}>
          <p className={`mb-2 ${isDark ? 'text-red-300' : 'text-red-800'}`}>
            <strong>Missing Nutrients:</strong> {missingNutrients.join(', ')}
          </p>
          <p className={`text-sm ${isDark ? 'text-red-400' : 'text-red-700'}`}>
            These nutrients are essential for preventing anaemia and supporting hormonal balance.
          </p>
        </div>
      )}

      <div className={`border rounded-lg p-4 ${
        isDark ? 'bg-blue-900/30 border-blue-500/50' : 'bg-blue-50 border-blue-200'
      }`}>
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-5 h-5 text-blue-500" />
          <h3 className={`${isDark ? 'text-blue-200' : 'text-blue-900'}`}>AI-Based Food Recommendations</h3>
        </div>
        <ul className="space-y-2">
          {getRecommendations().map((rec, index) => (
            <li key={index} className={`flex items-start gap-2 text-sm ${isDark ? 'text-blue-200' : 'text-blue-800'}`}>
              <span className="text-blue-500 mt-1">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
