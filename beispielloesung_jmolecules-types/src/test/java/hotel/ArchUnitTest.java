package hotel;

import com.tngtech.archunit.core.domain.JavaClasses;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;
import com.tngtech.archunit.lang.EvaluationResult;
import org.jmolecules.archunit.JMoleculesDddRules;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;

@AnalyzeClasses(packages = "hotel")
public class ArchUnitTest {

     @ArchTest
     ArchRule dddRules = JMoleculesDddRules.all();
}
