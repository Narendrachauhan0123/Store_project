pipeline {
    agent any

    environment {
        RELEASE_NAME = 'store-frontend'
        NAMESPACE = 'store'
        ECR_REPOSITORY = 'store-frontend'
        EKS_CLUSTER_NAME = 'kgs-prod-eks'
        ECR_HOST = '501258562242.dkr.ecr.ap-south-1.amazonaws.com';
        IMAGE = "${ECR_HOST}/${ECR_REPOSITORY}"
        APP_ENV = 'production'
        TAG = "${APP_ENV}-${currentBuild.number}"
    }

    stages {
        stage('Build') {
            steps {
                script {
                    sh "docker build . -t ${IMAGE}:${TAG}"
                }
            }
        }

        stage('Push to ECR') {
            steps {
                // Log in to ECR
                script {
                    sh "aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin ${ECR_HOST}"
                }
                script {
                    sh "docker push ${IMAGE}:${TAG}"
                }
            }
        }

        stage('Deploy to EKS') {
            steps {
                // Configure kubectl
                script {
                    sh "helm upgrade -i ${RELEASE_NAME} -n ${NAMESPACE} --set image.repository=${IMAGE} --set image.tag=${TAG} deployment --kube-context=${EKS_CLUSTER_NAME} --wait"
                }
            }
        }
    }
}
